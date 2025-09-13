from flask import Flask, render_template
from flask_socketio import SocketIO, emit
import paho.mqtt.client as mqtt

app = Flask(__name__)
socketio = SocketIO(app, cors_allowed_origins="https://mqtt.anhilyx.fr")

mqtt_client = mqtt.Client()

def on_message(client, userdata, msg):
    socketio.emit('new_message', {'topic': msg.topic, 'payload': msg.payload.decode()})

mqtt_client.on_message = on_message
mqtt_client.connect("test.mosquitto.org", 1883, 60)
mqtt_client.subscribe("irco/#")

@app.route('/')
def index():
    return render_template('index.html')

@socketio.on('publish_message')
def handle_publish_message(data):
    topic = f"irco/{data['username']}"
    payload = data['message']
    mqtt_client.publish(topic, payload)

if __name__ == '__main__':
    mqtt_client.loop_start()
    socketio.run(app, host="0.0.0.0", port=5000, debug=True, allow_unsafe_werkzeug=True)
