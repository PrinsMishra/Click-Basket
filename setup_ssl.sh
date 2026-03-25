sudo apt-get update
sudo apt-get install -y nginx certbot python3-certbot-nginx
echo "server {
    listen 80;
    server_name click-basket.duckdns.org;

    location / {
        proxy_pass http://localhost:8080;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}" | sudo tee /etc/nginx/sites-available/click-basket
sudo ln -sf /etc/nginx/sites-available/click-basket /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d click-basket.duckdns.org --non-interactive --agree-tos -m mishraprins323@gmail.com
