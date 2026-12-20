# workspace 目录 podman build -f apps/admin/Dockerfile -t xr_admin:1 .

ARG nodev=node:26-alpine

FROM ${nodev} AS nodeenv
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME/bin:$PATH"
RUN sed -i 's#https://cdn.alpinelinux.org#https://mirrors.tuna.tsinghua.edu.cn/alpine#g' /etc/apk/repositories
RUN apk add curl
RUN curl -fsSL https://get.pnpm.io/install.sh | env PNPM_VERSION=12.28.0 sh -
RUN pnpm config set registry https://registry.npmmirror.com

FROM nodeenv AS deps
WORKDIR /repo
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/admin ./apps/admin
RUN pnpm --filter admin deploy /depl
# pnpm deploy 核心逻辑: 子包复制和node_modules依赖自包含处理，变成 no workspace 项目

FROM deps AS build
WORKDIR /depl
RUN pnpm run build
RUN cp -r public .next/standalone/ && cp -r .next/static .next/standalone/.next/

FROM ${nodev} AS run
WORKDIR /app
COPY --from=build /depl/.next/standalone ./
EXPOSE 3000
CMD ["node", "server.js"]