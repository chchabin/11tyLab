// Définir NODE_ENV par défaut
if (!process.env.NODE_ENV) {
    process.env.NODE_ENV = 'development';
}

// Cibles de publication :
//   npm start          -> http://localhost:8080/            (développement)
//   npm run build:free -> liens relatifs à la racine (SITE_TARGET=free) : le même build
//                         fonctionne sur http://chchabin.free.fr/ et https://chchabin.pages-perso.free.fr/
//   npm run build:prod -> https://chchabin.github.io/11tyLab/ (NODE_ENV=production)
const TARGETS = {
    production: { baseURL: "https://chchabin.github.io/11tyLab/", pathPrefix: "/11tyLab/" },
    free:       { baseURL: "/",                                   pathPrefix: "/" },
    development:{ baseURL: "http://localhost:8080/",              pathPrefix: "/" },
};
const target = process.env.SITE_TARGET
    || (process.env.NODE_ENV === 'production' ? 'production' : 'development');
const SITE_CONFIG = {
    ...(TARGETS[target] || TARGETS.development),
    // Identifiant unique du build : sert au cache busting (?v=) et à version.json
    version: Date.now().toString(36),
};

const siteConfigs=require('./config/');
// npm install js-yaml --save-dev
const yaml = require('js-yaml');
// construction du toc
const markdownIt = require('markdown-it')
const markdownItAnchor = require('markdown-it-anchor')
const pluginTOC = require('eleventy-plugin-toc')
//shortcodes
const shortcodes = require('./_11ty/');
const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");

module.exports = function (eleventyConfig) {
    const selectedConfig=siteConfigs.configFree
    const serverName = selectedConfig.server.name;
    eleventyConfig.addGlobalData("site", SITE_CONFIG);

    eleventyConfig.addPassthroughCopy({
        'src/assets':"icon",
        'src/images':"images",
        'src/css':"css",
        'src/js':"js",
        'src/content':"content",
        "node_modules/mermaid/dist/mermaid.min.js": "js/mermaid.min.js"
    });


    eleventyConfig.addWatchTarget('src/{css,js}');

    // Add YAML support
    eleventyConfig.addDataExtension("yml", contents => yaml.load(contents));

    eleventyConfig.addCollection("byFolder", function(collectionApi) {
        const collections = {};

        collectionApi.getAll().forEach(item => {
            const folder = item.inputPath.split('/')[1]; // Premier dossier après src/
            if (!collections[folder]) {
                collections[folder] = [];
            }
            collections[folder].push(item);
        });

        return collections;
    });

    // Ajouter un filtre personnalisé `split`
    eleventyConfig.addFilter("split", function(value, delimiter) {
        if (typeof value === "string") {
            return value.split(delimiter);
        }
        return [];
    });
	//TOC
    // Markdown
	// Configure Markdown with shortcodes support
    let markdownLibrary = markdownIt({
        html: true,        // Enable HTML tags in source
        breaks: false,      // non Convert '\n' in paragraphs into <br>
        linkify: true,      // Autoconvert URL-like text to links
        typographer: true, // Améliorations typographiques
    });

    // Add anchor links to headings
    markdownLibrary.use(markdownItAnchor);
    // Mermaid : rendu côté navigateur (mermaid v11 chargé dans base.njk).
    // (remplace markdown-it-mermaid, qui embarquait mermaid v7 sans "flowchart").
    const defaultFence = markdownLibrary.renderer.rules.fence.bind(markdownLibrary.renderer.rules);
    markdownLibrary.renderer.rules.fence = (tokens, idx, options, env, slf) => {
        const token = tokens[idx];
        if (token.info.trim() === 'mermaid') {
            return `<pre class="mermaid">${markdownLibrary.utils.escapeHtml(token.content.trim())}</pre>\n`;
        }
        return defaultFence(tokens, idx, options, env, slf);
    };


    // Set up the Markdown processor
    eleventyConfig.setLibrary("md", markdownLibrary);


    eleventyConfig.addPlugin(pluginTOC, {
        tags: ['h2', 'h3'],
        wrapper: 'div'
    })
	//endTOC


    eleventyConfig.addPlugin(syntaxHighlight);
    //shortcodes
    // Dans.eleventy.js
    eleventyConfig.addShortcode("aref", (url, text) => shortcodes.aref(url, text, SITE_CONFIG));
    //eleventyConfig.addShortcode("aref", shortcodes.aref);
    eleventyConfig.addShortcode("figure-abs", (...args) => {
       // console.log("Arguments reçus:", args);
        //console.log("SITE_CONFIG dans shortcode:", SITE_CONFIG); // Debug
        return shortcodes.figure_abs(...args, SITE_CONFIG);
    });
    eleventyConfig.addShortcode("kbd", shortcodes.kdb);
    eleventyConfig.addShortcode("hamburger", shortcodes.hamburger);

    eleventyConfig.addPairedShortcode("questions", shortcodes.question);
    eleventyConfig.addPairedShortcode("bs-table", shortcodes.bsTable);
    eleventyConfig.addPairedShortcode("callout", shortcodes.callout);
    eleventyConfig.addPairedShortcode("bt-collapse", shortcodes.btcollapse);
    eleventyConfig.addPairedShortcode("col-n", shortcodes.coln);


    return {
        pathPrefix: SITE_CONFIG.pathPrefix,
        dir: {
            input: 'src',
            output: '_site',
        },
    };
};
