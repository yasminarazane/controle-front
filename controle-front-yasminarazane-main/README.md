[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/5Y54XYEW)

## Question 10 : Pourquoi stocker le token JWT en mémoire et pas dans localStorage ?

Le token est stocké en mémoire (state React) plutôt que dans localStorage pour des raisons de **sécurité**. En mémoire, le token est inaccessible aux attaques XSS (injection de code malveillant) qui pourraient lire localStorage via JavaScript. Cependant, le token en mémoire se perd au rafraîchissement de la page, ce qui est un compromis acceptable pour la sécurité. localStorage persisterait le token entre les sessions mais l'exposerait à des risques de vol via XSS. Pour un meilleur équilibre, on pourrait utiliser des **HttpOnly cookies** qui combinent persistance et sécurité (inaccessibles à JavaScript).
