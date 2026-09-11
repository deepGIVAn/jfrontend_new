ssh-keygen -t ed25519 -C "github-actions-jerome-frontend" -f ~/.ssh/gha-jerome-frontend -N ""

cat ~/.ssh/gha-jerome-frontend.pub >> ~/.ssh/authorized_keys

chmod 600 ~/.ssh/authorized_keys

cat ~/.ssh/gha-jerome-frontend

sudo usermod -aG docker $USER

exit

docker ps

chmod +x deploy.sh