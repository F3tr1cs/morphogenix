"use strict";

document.addEventListener("DOMContentLoaded", function () {
    var CATEGORY_DEFS = [
        {
            key: "HEIGHT",
            label: "Height",
            signals: ["height", "growth", "growth plate", "epiphyseal", "limb length", "stature", "igf-1", "hgh", "growth hormone", "bmp", "osteoblast", "chondrocyte", "рост", "зон роста", "зоны роста"]
        },
        {
            key: "WEIGHT_BODY",
            label: "Weight & Body Composition",
            signals: ["body fat", "fat mass", "lean mass", "weight", "bmi", "insulin", "glp-1", "leptin", "ghrelin", "calorie", "metabolic", "adipose", "вес", "жир", "масса тела"]
        },
        {
            key: "CRANIOFACIAL",
            label: "Facial Structure & Craniofacial",
            signals: ["craniofacial", "maxilla", "mandible", "jaw", "suture", "orthodontic", "occlusion", "midface", "looksmax", "череп", "челюсть", "лицев", "скулы"]
        },
        {
            key: "PEPTIDES",
            label: "Peptides",
            signals: ["peptide", "bpc-157", "tb-500", "cjc-1295", "ipamorelin", "selank", "semax", "ghk", "thymosin", "пептид", "семакс", "селанк"]
        },
        {
            key: "SARMS_ANABOLICS",
            label: "SARMs & Anabolics",
            signals: ["sarm", "rad-140", "lgd-4033", "mk-2866", "ostarine", "yk-11", "androgen receptor", "anabolic", "сарм", "остарин", "лигандрол", "анабол"]
        },
        {
            key: "GENETICS",
            label: "Genetics",
            signals: ["gene", "genes", "genetic", "genome", "allele", "dna", "rna", "snp", "gwas", "heritability", "methylation", "polymorphism", "epigenetic", "gene expression", "ген", "генет"]
        },
        {
            key: "COGNITIVE",
            label: "Cognitive",
            signals: ["cognitive", "neuro", "neurochemistry", "brainmaxx", "nootropic", "piracetam", "racetam", "modafinil", "attention", "executive", "bdnf", "dopamine", "acetylcholine", "serotonin", "gaba", "memory", "learning", "sleep", "мозг", "памят", "интеллект", "ноотроп", "брейн", "обуч", "вниман"]
        },
        {
            key: "ENDOCRINOLOGY",
            label: "Endocrinology & Hormones",
            signals: ["testosterone", "estradiol", "estrogen", "aromatase", "letrozole", "cortisol", "thyroid", "tsh", "t3", "t4", "prolactin", "lh", "fsh", "hpa axis", "эстроген", "андроген", "тестостерон", "кортизол", "гормон"]
        },
        {
            key: "PHARMACOLOGY",
            label: "Pharmacology & Compounds",
            signals: ["pharmacology", "compound", "agonist", "antagonist", "bioavailability", "half-life", "pharmacokinetics", "receptor", "affinity", "metabolism", "clearance", "фармаколог", "фармакокинет", "биодоступ", "период полувывед"]
        },
        {
            key: "PROTOCOLS",
            label: "Protocols & Interventions",
            signals: ["protocol", "cycle", "stack", "dosage", "regimen", "titration"]
        },
        {
            key: "META",
            label: "Meta / Reference",
            signals: ["reference", "index", "reading list", "sources", "glossary", "bibliography"]
        }
    ];

    var KEYWORD_LIBRARY = [
        { key: "GROWTH HORMONE", variants: ["growth hormone", "hgh", "somatotropin"], type: "hormone" },
        { key: "IGF-1", variants: ["igf-1", "igf1", "igf"], type: "hormone" },
        { key: "GHRH", variants: ["ghrh"], type: "hormone" },
        { key: "IGFBP", variants: ["igfbp"], type: "protein" },
        { key: "BMP", variants: ["bmp-2", "bmp2", "bmp"], type: "pathway" },
        { key: "NF-KB", variants: ["nf-kb", "nfkb"], type: "pathway" },
        { key: "MAPK", variants: ["mapk"], type: "pathway" },
        { key: "MTOR", variants: ["mtor"], type: "pathway" },
        { key: "AMPK", variants: ["ampk"], type: "pathway" },
        { key: "OSTEOBLAST", variants: ["osteoblast", "osteoblasts"], type: "process" },
        { key: "OSTEOCLAST", variants: ["osteoclast", "osteoclasts"], type: "process" },
        { key: "CHONDROCYTE", variants: ["chondrocyte", "chondrocytes"], type: "process" },
        { key: "GROWTH PLATE", variants: ["growth plate", "epiphyseal"], type: "process" },
        { key: "AR", variants: ["androgen receptor", " ar "], type: "receptor" },
        { key: "ER", variants: ["estrogen receptor", " er "], type: "receptor" },
        { key: "ANDROGEN", variants: ["androgen", "testosterone"], type: "hormone" },
        { key: "ESTROGEN", variants: ["estrogen", "estradiol"], type: "hormone" },
        { key: "CORTISOL", variants: ["cortisol"], type: "hormone" },
        { key: "THYROID", variants: ["thyroid", "tsh", "t3", "t4"], type: "hormone" },
        { key: "INSULIN", variants: ["insulin"], type: "hormone" },
        { key: "LEPTIN", variants: ["leptin"], type: "hormone" },
        { key: "GHRELIN", variants: ["ghrelin"], type: "hormone" },
        { key: "GLP-1", variants: ["glp-1", "glp1"], type: "hormone" },
        { key: "BDNF", variants: ["bdnf"], type: "gene" },
        { key: "COMT", variants: ["comt"], type: "gene" },
        { key: "DOPAMINE", variants: ["dopamine"], type: "neurotransmitter" },
        { key: "ACETYLCHOLINE", variants: ["acetylcholine", "ach"], type: "neurotransmitter" },
        { key: "SEROTONIN", variants: ["serotonin", "5-ht"], type: "neurotransmitter" },
        { key: "GABA", variants: ["gaba"], type: "neurotransmitter" },
        { key: "GLUTAMATE", variants: ["glutamate"], type: "neurotransmitter" },
        { key: "NOOTROPIC", variants: ["nootropic", "nootropics"], type: "compound" },
        { key: "SLEEP", variants: ["sleep", "circadian"], type: "process" },
        { key: "PIRACETAM", variants: ["piracetam", "пирацетам", "пирацетамы"], type: "compound" },
        { key: "ANIRACETAM", variants: ["aniracetam", "анирацетам"], type: "compound" },
        { key: "OXIRACETAM", variants: ["oxiracetam", "оксирацетам"], type: "compound" },
        { key: "PHENYLPIRACETAM", variants: ["phenylpiracetam", "фенилпирацетам"], type: "compound" },
        { key: "NOOPEPT", variants: ["noopept", "ноопепт"], type: "compound" },
        { key: "MODAFINIL", variants: ["modafinil", "модафинил"], type: "compound" },
        { key: "CAFFEINE", variants: ["caffeine", "кофеин"], type: "compound" },
        { key: "CHOLINE", variants: ["choline", "alpha-gpc", "cdp-choline", "холин"], type: "compound" },
        { key: "BRAINMAXXING", variants: ["brainmaxx", "brainmaxxing", "брейнмакс", "брейнмаксинг"], type: "process" },
        { key: "RAD-140", variants: ["rad-140", "rad140"], type: "sarm" },
        { key: "LGD-4033", variants: ["lgd-4033", "lgd4033", "ligandrol"], type: "sarm" },
        { key: "MK-2866", variants: ["mk-2866", "ostarine"], type: "sarm" },
        { key: "YK-11", variants: ["yk-11", "yk11"], type: "sarm" },
        { key: "MK-677", variants: ["mk-677", "ibutamoren"], type: "compound" },
        { key: "BPC-157", variants: ["bpc-157", "bpc157"], type: "peptide" },
        { key: "TB-500", variants: ["tb-500", "tb500"], type: "peptide" },
        { key: "CJC-1295", variants: ["cjc-1295", "cjc1295"], type: "peptide" },
        { key: "IPAMORELIN", variants: ["ipamorelin"], type: "peptide" },
        { key: "SELANK", variants: ["selank"], type: "peptide" },
        { key: "SEMAX", variants: ["semax"], type: "peptide" },
        { key: "GHK-CU", variants: ["ghk-cu", "ghk"], type: "peptide" },
        { key: "GWAS", variants: ["gwas"], type: "genetics" },
        { key: "SNP", variants: ["snp", "snps"], type: "genetics" },
        { key: "METHYLATION", variants: ["methylation", "epigenetic"], type: "genetics" },
        { key: "GENE EXPRESSION", variants: ["gene expression"], type: "genetics" },
        { key: "DNA", variants: ["dna"], type: "genetics" },
        { key: "RNA", variants: ["rna"], type: "genetics" },
        { key: "MYOSTATIN", variants: ["myostatin", "mstn", "миостатин"], type: "gene" },
        { key: "LETROZOLE", variants: ["letrozole", "летрозол"], type: "compound" },
        { key: "PROTOCOL", variants: ["protocol", "regimen", "cycle", "stack"], type: "protocol" },
        { key: "BIOAVAILABILITY", variants: ["bioavailability"], type: "pharmacology" },
        { key: "HALF-LIFE", variants: ["half-life", "half life"], type: "pharmacology" },
        { key: "RECEPTOR", variants: ["receptor"], type: "pharmacology" },
        { key: "BMI", variants: ["bmi"], type: "metric" },
        { key: "BODY FAT", variants: ["body fat", "fat mass"], type: "metric" }
    ];

    var CATEGORY_LOOKUP = {};
    CATEGORY_DEFS.forEach(function (def) {
        CATEGORY_LOOKUP[def.key] = def;
    });

    var messages = Array.prototype.slice.call(document.querySelectorAll(".message.default"));
    var historyEl = document.querySelector(".history");
    var searchInput = document.querySelector(".archive_search");
    var checkboxes = Array.prototype.slice.call(document.querySelectorAll(".category_item input[type=\"checkbox\"]"));
    var popover = document.getElementById("kb-popover");
    var backButton = document.getElementById("kb-back");
    var lastScrollTop = 0;

    function escapeRegExp(text) {
        return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    function hashString(input) {
        var hash = 2166136261;
        for (var i = 0; i < input.length; i++) {
            hash ^= input.charCodeAt(i);
            hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
        }
        return ("00000000" + (hash >>> 0).toString(16)).slice(-8);
    }

    function normalizeContent(text) {
        return text.toLowerCase()
            .replace(/https?:\/\/\S+/g, "")
            .replace(/[^a-z0-9]+/g, " ")
            .replace(/\s+/g, " ")
            .trim();
    }

    function htmlToMarkdown(html) {
        if (!html) {
            return "";
        }
        var text = html.replace(/<br\s*\/?>/gi, "\n");
        text = text.replace(/<strong>(.*?)<\/strong>/gi, "**$1**");
        text = text.replace(/<em>(.*?)<\/em>/gi, "_$1_");
        text = text.replace(/<u>(.*?)<\/u>/gi, "__$1__");
        text = text.replace(/<a [^>]*href=\"([^\"]*)\"[^>]*>(.*?)<\/a>/gi, "[$2]($1)");
        text = text.replace(/<[^>]*>/g, "");
        return text.replace(/\s+\n/g, "\n").trim();
    }

    function unique(list) {
        var seen = {};
        var out = [];
        list.forEach(function (item) {
            if (!item || seen[item]) {
                return;
            }
            seen[item] = true;
            out.push(item);
        });
        return out;
    }

    function getTextElement(message) {
        return message.querySelector(".text");
    }

    function getPlainText(message) {
        var textEl = getTextElement(message);
        return textEl ? textEl.textContent.trim() : "";
    }

    function getTitle(message, plainText) {
        var textEl = getTextElement(message);
        var strong = textEl ? textEl.querySelector("strong") : null;
        var title = strong ? strong.textContent.trim() : "";
        if (!title) {
            title = plainText.split("\n")[0] || "";
        }
        if (!title) {
            title = "Untitled";
        }
        if (title.length > 80) {
            title = title.slice(0, 77) + "...";
        }
        return title;
    }

    function hasVariant(textLower, variant) {
        if (variant.length <= 3 && variant.indexOf(" ") === -1) {
            var re = new RegExp("\\b" + escapeRegExp(variant) + "\\b", "i");
            return re.test(textLower);
        }
        return textLower.indexOf(variant) !== -1;
    }

    function extractKeywords(textLower) {
        var found = [];
        KEYWORD_LIBRARY.forEach(function (entry) {
            for (var i = 0; i < entry.variants.length; i++) {
                var variant = entry.variants[i];
                if (hasVariant(textLower, variant)) {
                    found.push(entry.key);
                    break;
                }
            }
        });
        return unique(found);
    }

    function getKeywordType(keyword) {
        for (var i = 0; i < KEYWORD_LIBRARY.length; i++) {
            if (KEYWORD_LIBRARY[i].key === keyword) {
                return KEYWORD_LIBRARY[i].type || "";
            }
        }
        return "";
    }

    function collectKeywordTypes(keywords) {
        var types = [];
        keywords.forEach(function (keyword) {
            var type = getKeywordType(keyword);
            if (type) {
                types.push(type);
            }
        });
        return unique(types);
    }

    function categorizePost(textLower, keywords) {
        var scores = {};
        CATEGORY_DEFS.forEach(function (def) {
            var score = 0;
            def.signals.forEach(function (signal) {
                if (textLower.indexOf(signal) !== -1) {
                    score += 2;
                }
            });
            keywords.forEach(function (keyword) {
                if (def.signals.indexOf(keyword.toLowerCase()) !== -1) {
                    score += 1;
                }
            });
            scores[def.key] = score;
        });

        function boost(key, amount) {
            scores[key] = (scores[key] || 0) + amount;
        }

        var keywordSet = {};
        keywords.forEach(function (keyword) {
            keywordSet[keyword] = true;
        });

        var types = collectKeywordTypes(keywords);
        var hasType = function (type) {
            return types.indexOf(type) !== -1;
        };

        if (keywordSet["GROWTH HORMONE"] || keywordSet["IGF-1"] || keywordSet["GROWTH PLATE"] || keywordSet["BMP"]) {
            boost("HEIGHT", 6);
        }
        if (keywordSet["BMI"] || keywordSet["BODY FAT"] || textLower.indexOf("body fat") !== -1) {
            boost("WEIGHT_BODY", 4);
        }
        if (hasType("peptide")) {
            boost("PEPTIDES", 5);
        }
        if (hasType("sarm")) {
            boost("SARMS_ANABOLICS", 5);
        }
        if (hasType("gene") || hasType("genetics")) {
            boost("GENETICS", 5);
        }
        if (hasType("neurotransmitter") || keywordSet["NOOTROPIC"] || keywordSet["BRAINMAXXING"]) {
            boost("COGNITIVE", 5);
        }
        if (hasType("hormone")) {
            boost("ENDOCRINOLOGY", 4);
        }
        if (hasType("pharmacology") || hasType("compound")) {
            boost("PHARMACOLOGY", 4);
        }
        if (hasType("protocol")) {
            boost("PROTOCOLS", 4);
        }

        var primary = "PHARMACOLOGY";
        var highest = -1;
        Object.keys(scores).forEach(function (key) {
            if (scores[key] > highest) {
                highest = scores[key];
                primary = key;
            }
        });
        if (highest <= 0) {
            primary = "PHARMACOLOGY";
        }

        var secondary = Object.keys(scores).filter(function (key) {
            return key !== primary && scores[key] >= Math.max(1, highest - 1);
        });

        return { primary: primary, secondary: secondary, scores: scores };
    }

    function shouldDelete(post, textLower, keywords) {
        return "";
    }
    function buildPost(message, index) {
        var plainText = getPlainText(message);
        var htmlText = getTextElement(message) ? getTextElement(message).innerHTML : "";
        var textLower = plainText.toLowerCase();
        var title = getTitle(message, plainText);
        var content = htmlToMarkdown(htmlText);
        var keywords = extractKeywords(textLower);
        var categoryInfo = categorizePost(textLower, keywords);
        var manualCategory = message.getAttribute("data-category");
        if (manualCategory) {
            categoryInfo.primary = manualCategory;
            categoryInfo.secondary = [];
        }
        var tags = unique([categoryInfo.primary].concat(categoryInfo.secondary, collectKeywordTypes(keywords)));
        var manualTags = message.getAttribute("data-tags");
        if (manualTags) {
            tags = unique(tags.concat(manualTags.split(",").map(function (tag) {
                return tag.trim();
            }).filter(Boolean)));
        }
        var post = {
            id: "kb-" + hashString(title + "|" + content),
            domId: message.id,
            title: title,
            content: content,
            category: categoryInfo.primary,
            tags: tags,
            keywords: keywords,
            links: [],
            deleted: false,
            deleteReason: "",
            order: index,
            plainText: plainText,
            textLower: textLower,
            wordCount: plainText ? plainText.split(/\s+/).length : 0,
            contentKey: normalizeContent(plainText)
        };

        var deleteReason = shouldDelete(post, textLower, keywords);
        if (deleteReason) {
            post.deleted = true;
            post.deleteReason = deleteReason;
        }
        return post;
    }

    function markDuplicates(posts) {
        return;
    }

    var posts = messages.map(buildPost);
    markDuplicates(posts);

    var activePosts = posts.filter(function (post) {
        return !post.deleted;
    });

    function buildKeywordIndex(posts) {
        var index = {};
        posts.forEach(function (post) {
            post.keywords.forEach(function (keyword) {
                if (!index[keyword]) {
                    index[keyword] = [];
                }
                index[keyword].push(post);
            });
        });
        return index;
    }

    function sharedKeywordScore(a, b) {
        var score = 0;
        a.keywords.forEach(function (keyword) {
            if (b.keywords.indexOf(keyword) !== -1) {
                score += 2;
            }
        });
        if (a.category === b.category) {
            score += 1;
        }
        return score;
    }

    function buildInlineLinks(post, keywordIndex) {
        var links = [];
        post.keywords.forEach(function (keyword) {
            var candidates = (keywordIndex[keyword] || []).filter(function (candidate) {
                return candidate.id !== post.id;
            });
            if (!candidates.length) {
                return;
            }
            var ranked = candidates.map(function (candidate) {
                return { post: candidate, score: sharedKeywordScore(post, candidate) };
            }).sort(function (a, b) {
                return b.score - a.score;
            });
            var bestScore = ranked[0].score;
            var top = ranked.filter(function (item) {
                return item.score >= bestScore - 1;
            }).slice(0, 5);
            var primary = ranked[0].post;
            links.push({
                anchorText: keyword,
                targetPostId: primary.id,
                targetTitle: primary.title,
                confidence: Math.min(1, (bestScore + 1) / 6),
                targets: top.map(function (item) {
                    return { id: item.post.id, domId: item.post.domId, title: item.post.title };
                })
            });
        });
        return links;
    }

    function buildRelatedPosts(post, posts) {
        var candidates = posts.filter(function (candidate) {
            return candidate.id !== post.id && !candidate.deleted;
        });
        var ranked = candidates.map(function (candidate) {
            return { post: candidate, score: sharedKeywordScore(post, candidate) };
        }).sort(function (a, b) {
            return b.score - a.score;
        });
        return ranked.filter(function (item) {
            return item.score > 0;
        }).slice(0, 4).map(function (item) {
            return item.post;
        });
    }

    function applyLinks(posts, keywordIndex) {
        posts.forEach(function (post) {
            post.inlineLinks = buildInlineLinks(post, keywordIndex).slice(0, 18);
            post.related = buildRelatedPosts(post, posts);
            post.links = post.inlineLinks.concat(post.related.map(function (related) {
                return {
                    anchorText: related.title,
                    targetPostId: related.id,
                    targetTitle: related.title,
                    confidence: 0.6,
                    targets: [{ id: related.id, domId: related.domId, title: related.title }]
                };
            }));
        });
    }

    var keywordIndex = buildKeywordIndex(activePosts);
    applyLinks(activePosts, keywordIndex);

    function ensureInboundLinks(posts) {
        var byId = {};
        posts.forEach(function (post) {
            post.inbound = 0;
            byId[post.id] = post;
        });
        posts.forEach(function (post) {
            post.links.forEach(function (link) {
                var target = byId[link.targetPostId];
                if (target) {
                    target.inbound += 1;
                }
            });
        });
        var hubs = posts.slice().sort(function (a, b) {
            return b.links.length - a.links.length;
        });
        posts.forEach(function (post) {
            if (post.inbound > 0 || post.deleted) {
                return;
            }
            var candidate = null;
            for (var i = 0; i < hubs.length; i++) {
                if (hubs[i].id !== post.id && hubs[i].category === post.category) {
                    candidate = hubs[i];
                    break;
                }
            }
            if (!candidate) {
                for (var j = 0; j < hubs.length; j++) {
                    if (hubs[j].id !== post.id) {
                        candidate = hubs[j];
                        break;
                    }
                }
            }
            if (candidate) {
                candidate.related = candidate.related || [];
                candidate.related.push(post);
                candidate.links.push({
                    anchorText: post.title,
                    targetPostId: post.id,
                    targetTitle: post.title,
                    confidence: 0.4,
                    targets: [{ id: post.id, domId: post.domId, title: post.title }]
                });
                post.inbound += 1;
            }
        });
    }

    ensureInboundLinks(activePosts);
    function renderChips(message, post) {
        var existing = message.querySelector(".category_chips");
        if (existing) {
            existing.parentNode.removeChild(existing);
        }
        var wrap = document.createElement("div");
        wrap.className = "category_chips";
        var primary = document.createElement("span");
        primary.className = "category_chip primary";
        primary.textContent = CATEGORY_LOOKUP[post.category] ? CATEGORY_LOOKUP[post.category].label : post.category;
        wrap.appendChild(primary);
        post.tags.filter(function (tag) {
            return tag !== post.category;
        }).slice(0, 4).forEach(function (tag) {
            var chip = document.createElement("span");
            chip.className = "category_chip tag";
            chip.textContent = tag.toUpperCase();
            wrap.appendChild(chip);
        });
        var anchor = message.querySelector(".from_name");
        if (anchor && anchor.parentNode) {
            anchor.parentNode.insertBefore(wrap, anchor.nextSibling);
        } else {
            var body = message.querySelector(".body");
            if (body) {
                body.insertBefore(wrap, body.firstChild);
            }
        }
    }

    function addRelatedLinks(message, post) {
        var existing = message.querySelector(".kb_related");
        if (existing) {
            existing.parentNode.removeChild(existing);
        }
        if (!post.related || !post.related.length) {
            return;
        }
        var wrap = document.createElement("div");
        wrap.className = "kb_related";
        var label = document.createElement("div");
        label.className = "kb_related_title";
        label.textContent = "Related";
        wrap.appendChild(label);
        post.related.forEach(function (related) {
            var link = document.createElement("a");
            link.href = "#" + related.domId;
            link.className = "kb_link";
            link.dataset.target = related.domId;
            link.dataset.term = related.title;
            link.textContent = related.title;
            wrap.appendChild(link);
        });
        var textEl = getTextElement(message);
        if (textEl) {
            textEl.appendChild(wrap);
        }
    }

    function applyInlineLinks(message, post) {
        var textEl = getTextElement(message);
        if (!textEl || !post.inlineLinks.length) {
            return;
        }
        var anchors = post.inlineLinks.map(function (link) {
            return link.anchorText;
        }).sort(function (a, b) {
            return b.length - a.length;
        });
        var used = {};
        anchors.forEach(function (anchor) {
            if (used[anchor]) {
                return;
            }
            var walker = document.createTreeWalker(textEl, NodeFilter.SHOW_TEXT, {
                acceptNode: function (node) {
                    if (!node.nodeValue || !node.nodeValue.trim()) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    if (node.parentNode && node.parentNode.closest("a")) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    return NodeFilter.FILTER_ACCEPT;
                }
            });
            while (walker.nextNode()) {
                var node = walker.currentNode;
                var value = node.nodeValue;
                var lower = value.toLowerCase();
                var anchorLower = anchor.toLowerCase();
                var idx = lower.indexOf(anchorLower);
                if (idx === -1) {
                    continue;
                }
                var before = value.slice(0, idx);
                var match = value.slice(idx, idx + anchor.length);
                var after = value.slice(idx + anchor.length);
                var prevChar = idx > 0 ? value[idx - 1] : " ";
                var nextChar = idx + anchor.length < value.length ? value[idx + anchor.length] : " ";
                if (/[a-zA-Z0-9]/.test(prevChar) || /[a-zA-Z0-9]/.test(nextChar)) {
                    continue;
                }
                var linkInfo = post.inlineLinks.filter(function (link) {
                    return link.anchorText === anchor;
                })[0];
                if (!linkInfo) {
                    return;
                }
                var linkEl = document.createElement("a");
                linkEl.className = "kb_link";
                linkEl.href = "#" + linkInfo.targets[0].domId;
                linkEl.dataset.term = anchor;
                linkEl.dataset.target = linkInfo.targets[0].domId;
                if (linkInfo.targets.length > 1) {
                    linkEl.classList.add("kb_link_multiple");
                    linkEl.dataset.targets = JSON.stringify(linkInfo.targets);
                }
                linkEl.textContent = match;
                var fragment = document.createDocumentFragment();
                if (before) {
                    fragment.appendChild(document.createTextNode(before));
                }
                fragment.appendChild(linkEl);
                if (after) {
                    fragment.appendChild(document.createTextNode(after));
                }
                node.parentNode.replaceChild(fragment, node);
                used[anchor] = true;
                break;
            }
        });
    }

    function clearTermHighlights() {
        Array.prototype.slice.call(document.querySelectorAll(".kb_term_highlight")).forEach(function (node) {
            var parent = node.parentNode;
            if (!parent) {
                return;
            }
            parent.replaceChild(document.createTextNode(node.textContent), node);
            parent.normalize();
        });
    }

    function highlightTerm(message, term) {
        if (!term) {
            return;
        }
        clearTermHighlights();
        var textEl = getTextElement(message);
        if (!textEl) {
            return;
        }
        var walker = document.createTreeWalker(textEl, NodeFilter.SHOW_TEXT, {
            acceptNode: function (node) {
                if (!node.nodeValue || !node.nodeValue.trim()) {
                    return NodeFilter.FILTER_REJECT;
                }
                if (node.parentNode && node.parentNode.closest("a")) {
                    return NodeFilter.FILTER_REJECT;
                }
                return NodeFilter.FILTER_ACCEPT;
            }
        });
        var termLower = term.toLowerCase();
        while (walker.nextNode()) {
            var node = walker.currentNode;
            var value = node.nodeValue;
            var idx = value.toLowerCase().indexOf(termLower);
            if (idx === -1) {
                continue;
            }
            var before = value.slice(0, idx);
            var match = value.slice(idx, idx + term.length);
            var after = value.slice(idx + term.length);
            var mark = document.createElement("span");
            mark.className = "kb_term_highlight";
            mark.textContent = match;
            var fragment = document.createDocumentFragment();
            if (before) {
                fragment.appendChild(document.createTextNode(before));
            }
            fragment.appendChild(mark);
            if (after) {
                fragment.appendChild(document.createTextNode(after));
            }
            node.parentNode.replaceChild(fragment, node);
            break;
        }
    }

    function navigateToTarget(target, term) {
        var element = document.getElementById(target.domId);
        if (!element) {
            return;
        }
        lastScrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        if (backButton) {
            backButton.hidden = false;
        }
        ScrollToElement(element, function () {
            AddClass(element, "selected");
            setTimeout(function () {
                RemoveClass(element, "selected");
            }, 1000);
            highlightTerm(element, term);
        });
    }

    function showPopover(linkEl, targets, term) {
        if (!popover) {
            return;
        }
        popover.innerHTML = "";
        targets.forEach(function (target) {
            var item = document.createElement("a");
            item.href = "#" + target.domId;
            item.className = "kb_popover_item";
            item.textContent = target.title;
            item.addEventListener("click", function (event) {
                event.preventDefault();
                popover.hidden = true;
                navigateToTarget(target, term);
            });
            popover.appendChild(item);
        });
        var rect = linkEl.getBoundingClientRect();
        popover.style.top = (window.scrollY + rect.bottom + 8) + "px";
        popover.style.left = (window.scrollX + rect.left) + "px";
        popover.hidden = false;
    }

    function hidePopover() {
        if (popover) {
            popover.hidden = true;
        }
    }

    function updateCounts() {
        var counts = {};
        CATEGORY_DEFS.forEach(function (def) {
            counts[def.key] = 0;
        });
        activePosts.forEach(function (post) {
            if (counts[post.category] !== undefined) {
                counts[post.category] += 1;
            }
        });
        Array.prototype.slice.call(document.querySelectorAll(".category_count")).forEach(function (el) {
            var key = el.getAttribute("data-count");
            el.textContent = counts[key] || 0;
        });
        var total = document.querySelector("[data-stat=\"messages\"]");
        if (total) {
            total.textContent = activePosts.length;
        }
    }

    function updateOverview(posts) {
        var pruned = posts.filter(function (post) {
            return post.deleted;
        });
        var keywordCount = unique([].concat.apply([], activePosts.map(function (post) {
            return post.keywords;
        }))).length;
        var statPosts = document.querySelector("[data-kb-stat=\"posts\"]");
        var statPruned = document.querySelector("[data-kb-stat=\"pruned\"]");
        var statKeywords = document.querySelector("[data-kb-stat=\"keywords\"]");
        if (statPosts) {
            statPosts.textContent = activePosts.length;
        }
        if (statPruned) {
            statPruned.textContent = pruned.length;
        }
        if (statKeywords) {
            statKeywords.textContent = keywordCount;
        }

        var prunedList = document.querySelector("[data-kb-list=\"pruned\"]");
        if (prunedList) {
            prunedList.innerHTML = "";
            pruned.slice(0, 12).forEach(function (post) {
                var row = document.createElement("div");
                row.className = "kb_list_item";
                row.innerHTML = "<div>" + post.title + "</div><span>" + post.deleteReason + "</span>";
                prunedList.appendChild(row);
            });
            if (!pruned.length) {
                prunedList.textContent = "None";
            }
        }

        var termCounts = {};
        activePosts.forEach(function (post) {
            post.inlineLinks.forEach(function (link) {
                termCounts[link.anchorText] = (termCounts[link.anchorText] || 0) + 1;
            });
        });
        var topTerms = Object.keys(termCounts).sort(function (a, b) {
            return termCounts[b] - termCounts[a];
        }).slice(0, 10);
        var termList = document.querySelector("[data-kb-list=\"terms\"]");
        if (termList) {
            termList.innerHTML = "";
            topTerms.forEach(function (term) {
                var row = document.createElement("div");
                row.className = "kb_list_item";
                row.innerHTML = "<div>" + term + "</div><span>" + termCounts[term] + "</span>";
                termList.appendChild(row);
            });
            if (!topTerms.length) {
                termList.textContent = "None";
            }
        }

        var centralityList = document.querySelector("[data-kb-list=\"centrality\"]");
        if (centralityList) {
            centralityList.innerHTML = "";
            var ranked = activePosts.slice().sort(function (a, b) {
                return (b.links.length + b.inbound) - (a.links.length + a.inbound);
            }).slice(0, 8);
            ranked.forEach(function (post) {
                var score = post.links.length + post.inbound;
                var row = document.createElement("div");
                row.className = "kb_list_item";
                row.innerHTML = "<div>" + post.title + "</div><span>" + score + "</span>";
                centralityList.appendChild(row);
            });
            if (!ranked.length) {
                centralityList.textContent = "None";
            }
        }

        var orphans = activePosts.filter(function (post) {
            return post.inbound === 0;
        });
        var orphanList = document.querySelector("[data-kb-list=\"orphans\"]");
        if (orphanList) {
            orphanList.innerHTML = "";
            orphans.slice(0, 10).forEach(function (post) {
                var row = document.createElement("div");
                row.className = "kb_list_item";
                row.innerHTML = "<div>" + post.title + "</div><span>No inbound</span>";
                orphanList.appendChild(row);
            });
            if (!orphans.length) {
                orphanList.textContent = "None";
            }
        }
    }

    function attachMetadata(message, post) {
        message.setAttribute("data-kb-id", post.id);
        message.setAttribute("data-category", post.category);
        message.setAttribute("data-tags", post.tags.join(","));
        message.setAttribute("data-keywords", post.keywords.join(","));
        message.setAttribute("data-deleted", post.deleted ? "true" : "false");
    }

    function buildSearchIndex(post) {
        return [post.title, post.plainText, post.category, post.tags.join(" "), post.keywords.join(" ")].join(" ").toLowerCase();
    }

    var searchIndex = {};
    posts.forEach(function (post, index) {
        var message = messages[index];
        attachMetadata(message, post);
        renderChips(message, post);
        if (post.deleted) {
            message.dataset.deleted = "true";
        }
        message.dataset.order = post.order;
        searchIndex[post.id] = buildSearchIndex(post);
    });

    activePosts.forEach(function (post) {
        var message = document.getElementById(post.domId);
        if (!message) {
            return;
        }
        applyInlineLinks(message, post);
        addRelatedLinks(message, post);
    });

    updateCounts();
    updateOverview(posts);
    function getActiveCategories() {
        var active = [];
        checkboxes.forEach(function (checkbox) {
            if (checkbox.checked) {
                active.push(checkbox.value);
            }
        });
        return active;
    }

    function updateServiceVisibility(query) {
        var services = Array.prototype.slice.call(document.querySelectorAll(".message.service"));
        if (query) {
            services.forEach(function (service) {
                service.style.display = "none";
            });
            return;
        }
        var items = Array.prototype.slice.call(document.querySelectorAll(".message"));
        var currentService = null;
        var hasVisible = false;
        items.forEach(function (item) {
            if (item.classList.contains("service")) {
                if (currentService) {
                    currentService.style.display = hasVisible ? "" : "none";
                }
                currentService = item;
                hasVisible = false;
                return;
            }
            if (item.classList.contains("default") && item.style.display !== "none") {
                hasVisible = true;
            }
        });
        if (currentService) {
            currentService.style.display = hasVisible ? "" : "none";
        }
    }

    function applyFilters() {
        var activeCategories = getActiveCategories();
        var query = searchInput ? searchInput.value.trim().toLowerCase() : "";
        var visibleCount = 0;
        var rankedMessages = [];

        posts.forEach(function (post) {
            var message = document.getElementById(post.domId);
            if (!message) {
                return;
            }
            var matchCategory = activeCategories.length ? activeCategories.indexOf(post.category) !== -1 : false;
            var searchScore = 0;
            if (query) {
                var haystack = searchIndex[post.id] || "";
                query.split(/\s+/).forEach(function (token) {
                    if (!token) {
                        return;
                    }
                    if (post.title.toLowerCase().indexOf(token) !== -1) {
                        searchScore += 3;
                    }
                    if (post.keywords.join(" ").toLowerCase().indexOf(token) !== -1) {
                        searchScore += 2;
                    }
                    if (haystack.indexOf(token) !== -1) {
                        searchScore += 1;
                    }
                });
                searchScore += Math.min(3, (post.links.length + post.inbound) / 6);
            } else {
                searchScore = 1;
            }
            var matchSearch = searchScore > 0;
            var visible = matchCategory && matchSearch;
            message.style.display = visible ? "" : "none";
            if (visible) {
                visibleCount += 1;
                rankedMessages.push({ message: message, score: searchScore, order: post.order });
            }
        });

        if (query && historyEl) {
            rankedMessages.sort(function (a, b) {
                if (b.score === a.score) {
                    return a.order - b.order;
                }
                return b.score - a.score;
            });
            var fragment = document.createDocumentFragment();
            rankedMessages.forEach(function (item) {
                fragment.appendChild(item.message);
            });
            historyEl.appendChild(fragment);
        }

        var visibleStat = document.querySelector("[data-stat=\"visible\"]");
        if (visibleStat) {
            visibleStat.textContent = visibleCount;
        }

        updateServiceVisibility(query);
    }

    applyFilters();

    checkboxes.forEach(function (checkbox) {
        checkbox.addEventListener("change", applyFilters);
    });

    if (searchInput) {
        searchInput.addEventListener("input", applyFilters);
    }

    Array.prototype.slice.call(document.querySelectorAll("[data-filter-action]")).forEach(function (button) {
        button.addEventListener("click", function () {
            var action = button.getAttribute("data-filter-action");
            checkboxes.forEach(function (checkbox) {
                checkbox.checked = (action === "all");
            });
            applyFilters();
        });
    });

    document.addEventListener("click", function (event) {
        var link = event.target.closest(".kb_link");
        if (!link) {
            if (popover && !popover.contains(event.target)) {
                hidePopover();
            }
            return;
        }
        if (link.classList.contains("kb_popover_item")) {
            return;
        }
        event.preventDefault();
        var term = link.dataset.term || link.textContent;
        if (link.dataset.targets) {
            var targets = JSON.parse(link.dataset.targets);
            showPopover(link, targets, term);
            return;
        }
        var target = { domId: link.dataset.target, title: link.textContent };
        hidePopover();
        navigateToTarget(target, term);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            hidePopover();
        }
    });

    if (backButton) {
        backButton.addEventListener("click", function () {
            window.scrollTo({ top: lastScrollTop, behavior: "smooth" });
            backButton.hidden = true;
            clearTermHighlights();
        });
    }

    window.KB_DATA = {
        categories: CATEGORY_DEFS.map(function (def) {
            return { key: def.key, label: def.label };
        }),
        posts: posts
    };
});
