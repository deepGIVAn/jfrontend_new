ssh-keygen -t ed25519 -C "ec2-access-jerome-frontend" -f ~/.ssh/repo-jerome-frontend-key

cat ~/.ssh/repo-jerome-frontend-key.pub

nano ~/.ssh/config

Host github.com-jerome-frontend
  HostName github.com
  User git
  IdentityFile ~/.ssh/repo-jerome-frontend-key
  IdentitiesOnly yes

git clone git@github.com-jerome-frontend:deepgivan/jfrontend_new.git