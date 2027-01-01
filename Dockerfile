# The page with a small web server, for Google Cloud Run (see "Putting it on Google Cloud Run" in README.md).
# "stable" and no version number: every build then takes the newest security fixes of nginx.

# 1. Collect what the page needs, and nothing else. A new folder of the page has to be added here.
FROM nginx:stable-alpine-slim AS site
WORKDIR /site
COPY index.html ./
COPY js ./js
COPY img ./img
COPY snd ./snd
COPY lib ./lib
# Text is compressed once, here, and not again for every visitor.
RUN find . \( -name '*.html' -o -name '*.js' \) -exec gzip -9 -k {} +

# 2. The server. It runs without root rights, so the files belong to its own user.
FROM nginx:stable-alpine-slim
COPY --from=site --chown=nginx /site /site
COPY --chown=nginx nginx.conf.template /etc/nginx/templates/
# When it starts, the image writes the port into the template and puts the result into /tmp. Cloud Run sets PORT itself.
ENV PORT=8080 NGINX_ENVSUBST_OUTPUT_DIR=/tmp
USER nginx
CMD ["nginx", "-e", "stderr", "-c", "/tmp/nginx.conf"]
