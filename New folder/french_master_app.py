import customtkinter as ctk
import pyttsx3


# -------------------------
# SPEECH
# -------------------------

speaker = pyttsx3.init()

def speak(word):
    speaker.stop()
    speaker.setProperty("rate",120)
    speaker.say(word)
    speaker.runAndWait()



# -------------------------
# APP
# -------------------------

ctk.set_appearance_mode("light")
ctk.set_default_color_theme("blue")


app = ctk.CTk()

app.title("French Master - Pronunciation")

app.geometry("900x700")



title = ctk.CTkLabel(
    app,
    text="🌈 Pronunciation",
    font=("Arial",50,"bold")
)

title.pack(pady=30)



sub = ctk.CTkLabel(
    app,
    text="Click a French word to hear pronunciation",
    font=("Arial",20)
)

sub.pack()



# Search

search = ctk.CTkEntry(
    app,
    width=700,
    height=45,
    placeholder_text="Search French word..."
)

search.pack(pady=30)



words=[

("Bonjour","GOOD MORNING"),
("Merci","THANK YOU"),
("Au revoir","GOODBYE"),
("Pomme","APPLE"),
("Chat","CAT"),
("Chien","DOG"),
("Maison","HOUSE"),
("Fille","GIRL"),
("Garçon","BOY")

]



frame=ctk.CTkFrame(app)

frame.pack(
    fill="both",
    expand=True,
    padx=30,
    pady=20
)



for french,meaning in words:


    card=ctk.CTkFrame(
        frame,
        corner_radius=20
    )

    card.pack(
        pady=10,
        fill="x"
    )


    btn=ctk.CTkButton(

        card,

        text=f"{french} 🔊",

        height=50,

        font=("Arial",22,"bold"),

        command=lambda w=french:speak(w)

    )

    btn.pack(
        side="left",
        padx=20,
        pady=15
    )


    label=ctk.CTkLabel(

        card,

        text=meaning,

        font=("Arial",20)

    )

    label.pack(
        side="right",
        padx=30
    )



app.mainloop()