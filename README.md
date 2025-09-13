## Contexte

Ce projet accompagne le [serveur MQTT Chatbot](https://github.com/Anhilyx/mqtt-chatbot).

Il fournit une petite application permettant :

- D’afficher le chat MQTT en temps réel

- D’envoyer facilement des messages via une interface utilisateur simple

L’objectif principal était de proposer une UI accessible pour interagir avec le serveur et rendre l’expérience plus agréable que la ligne de commande.

---

## Fonctionnalités 🚀

- **Frontend (React)** : une messagerie classique (liste de messages, zone de saisie, envoi rapide).

- **Backend (Flask)** : gère la connexion MQTT (écoute + envoi).

- Interface web simple et fonctionnelle.

---

## Équivalent CLI 🖥️

L’application reproduit le comportement suivant :

```bash
# Écouter tous les messages
mosquitto_sub -h test.mosquitto.org -t irco/+ -v  

# Publier un message
mosquitto_pub -h test.mosquitto.org -t irco/<username> -m "<message>"
```
