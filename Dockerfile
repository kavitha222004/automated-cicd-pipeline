FROM nginx:alpine

COPY index.html style.css script.js /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/
COPY images/ /usr/share/nginx/html/images/
COPY certificates/ /usr/share/nginx/html/certificates/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]