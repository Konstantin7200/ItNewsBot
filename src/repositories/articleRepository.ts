import { prisma } from "../db/prisma";
import { ArticleCreateInput } from "../generated/models";

export const articleRepository = {
  async getArticle() {},
  async insertArticle(...articles: ArticleCreateInput[]) {
    await prisma.article.createMany({ data: articles });
  },
};
