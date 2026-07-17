import sys

if len(sys.argv) > 1:
    argumento = sys.argv[1]
    print(f"Argumento recibido: {argumento}")
else:
    print("No se recibió ningún argumento.")