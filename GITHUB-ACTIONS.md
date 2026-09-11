




ssh-keygen -t ed25519 -C "github-actions-jerome-frontend" -f ~/.ssh/gha-jerome-frontend -N ""

cat ~/.ssh/gha-jerome-frontend.pub >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys




-----BEGIN OPENSSH PRIVATE KEY-----
b3BlbnNzaC1rZXktdjEAAAAABG5vbmUAAAAEbm9uZQAAAAAAAAABAAAAMwAAAAtzc2gtZW
QyNTUxOQAAACA9nxAU1+CfvhXPSRm4AOlICbCAnohbBrP1q6izrY5ggQAAAKhkHCzIZBws
yAAAAAtzc2gtZWQyNTUxOQAAACA9nxAU1+CfvhXPSRm4AOlICbCAnohbBrP1q6izrY5ggQ
AAAEBYh4qnAmj/EOv5Y8eNyj44+zMD7ezZkpHu177ZLt7naT2fEBTX4J++Fc9JGbgA6UgJ
sICeiFsGs/WrqLOtjmCBAAAAHmdpdGh1Yi1hY3Rpb25zLWplcm9tZS1mcm9udGVuZAECAw
QFBgc=
-----END OPENSSH PRIVATE KEY-----

sudo usermod -aG docker $USER

exit

docker ps


chmod +x deploy.sh