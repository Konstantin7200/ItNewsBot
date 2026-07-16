import { XMLParser } from "fast-xml-parser";
import { articleRepository } from "../repositories/articleRepository";
import { ArticleCreateInput } from "../generated/models";

export const articleService = {
  async loadInitialArticles() {
    const response = await fetch("https://www.freecodecamp.org/news/sitemap-posts.xml");
    const data = await response.text();
    const parser = new XMLParser();
    const jObj = parser.parse(data);
    let arr: ArticleCreateInput[] = [];
    for (let obj of jObj.urlset.url as freeCodeCampArticle[]) {
      arr.push({
        url: obj.loc,
        title: parseTitle(obj.loc),
        createdAt: new Date(obj.lastmod.substring(0, 10)),
      });
    }
    articleRepository.insertArticle(...arr);
  },
};
type freeCodeCampArticle = {
  loc: string;
  lastmod: string;
};

export function parseTitle(url: string) {
    //https://www.freecodecamp.org/news/build-pdf-margin-tool-javascript/

    const dashedTitle=url.substring("https://www.freecodecamp.org/news/".length,url.length-1)
    return ((dashedTitle[0].toUpperCase())+dashedTitle.slice(1)).split('-').join(' ') 
}
