import { AppError } from "@/lib/errors";

interface ContentDelegate<T, CreateData, UpdateData> {
  findMany: (args: any) => Promise<T[]>;
  findUnique: (args: { where: { id: string } }) => Promise<T | null>;
  create: (args: { data: CreateData }) => Promise<T>;
  update: (args: { where: { id: string }; data: UpdateData }) => Promise<T>;
  delete: (args: { where: { id: string } }) => Promise<T>;
}

export function createContentCrud<T, CreateData, UpdateData>(
  delegate: ContentDelegate<T, CreateData, UpdateData>,
  activeExtraWhere: Record<string, unknown> = {},
) {
  return {
    async getActive() {
      return delegate.findMany({
        where: { isActive: true, ...activeExtraWhere },
        orderBy: { sortOrder: "asc" },
      });
    },

    async getAll() {
      return delegate.findMany({ orderBy: { sortOrder: "asc" } });
    },

    async getById(id: string) {
      return delegate.findUnique({ where: { id } });
    },

    async create(data: CreateData) {
      return delegate.create({ data });
    },

    async update(id: string, data: UpdateData) {
      const existing = await delegate.findUnique({ where: { id } });

      if (!existing) {
        throw new AppError("Not found.", 404);
      }

      return delegate.update({ where: { id }, data });
    },

    async remove(id: string) {
      const existing = await delegate.findUnique({ where: { id } });

      if (!existing) {
        throw new AppError("Not found.", 404);
      }

      return delegate.delete({ where: { id } });
    },
  };
}
