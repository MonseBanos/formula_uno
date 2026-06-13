async function mostrarPredicciones() {

    const grid = document.getElementById("cards-grid");
    const welcome = document.getElementById("welcome-view");
    const resultados = document.getElementById("resultados-carrera");
    const panel = document.getElementById("predicciones-panel");

    welcome.classList.add("hidden");
    grid.classList.add("hidden");
    resultados.classList.add("hidden");

    panel.classList.remove("hidden");

    panel.innerHTML = `
        <div class="bg-zinc-900 border border-red-600 rounded-xl p-6">

            <h2 class="text-3xl font-bold text-red-500 mb-6">
                🔮 Predicción de Carrera
            </h2>

            <div class="grid md:grid-cols-2 gap-4">

                <div>
                    <label class="block mb-2 font-bold">
                        Selecciona un Piloto
                    </label>

                    <select
                        id="selectPiloto"
                        class="w-full p-3 rounded bg-zinc-950 border border-zinc-700"
                    >
                    </select>
                </div>

                <div>
                    <label class="block mb-2 font-bold">
                        Selecciona un Circuito
                    </label>

                    <select
                        id="selectCircuito"
                        class="w-full p-3 rounded bg-zinc-950 border border-zinc-700"
                    >
                    </select>
                </div>

            </div>

            <button
                id="btnPredecir"
                class="mt-6 bg-red-600 hover:bg-red-700 px-6 py-3 rounded font-bold"
            >
                Calcular Probabilidad
            </button>

            <div
                id="resultadoPrediccion"
                class="mt-6"
            >
            </div>

        </div>
    `;

    try {

        const pilotos = await fetch(`${API}/pilotos`)
            .then(res => res.json());

        const circuitos = await fetch(`${API}/circuitos`)
            .then(res => res.json());

        const selectPiloto =
            document.getElementById("selectPiloto");

        const selectCircuito =
            document.getElementById("selectCircuito");

        pilotos.forEach(p => {

            const option = document.createElement("option");

            option.value = p.id_piloto;

            option.textContent =
                `${p.nombre} ${p.apellido}`;

            selectPiloto.appendChild(option);

        });

        circuitos.forEach(c => {

            const option = document.createElement("option");

            option.value = c.id_circuito;

            option.textContent = c.nombre;

            selectCircuito.appendChild(option);

        });

        document
            .getElementById("btnPredecir")
            .addEventListener("click", async () => {

                const idPiloto =
                    selectPiloto.value;

                const idCircuito =
                    selectCircuito.value;

                const resultadoDiv =
                    document.getElementById("resultadoPrediccion");

                resultadoDiv.innerHTML = `
                    <p class="text-zinc-400">
                        Calculando...
                    </p>
                `;

                const respuesta =
                    await fetch(
                        `${API}/predicciones?idPiloto=${idPiloto}&idCircuito=${idCircuito}`
                    );

                const data =
                    await respuesta.json();

                resultadoDiv.innerHTML = `
                    <div class="bg-zinc-950 border border-zinc-800 rounded-xl p-6">

                        <h3 class="text-2xl font-bold text-white mb-4">
                            Resultado de Predicción
                        </h3>

                        <p class="mb-2">
                            <span class="text-red-500 font-bold">
                                Piloto:
                            </span>
                            ${data.piloto?.piloto || "N/A"}
                        </p>

                        <p class="mb-2">
                            <span class="text-red-500 font-bold">
                                Circuito:
                            </span>
                            ${data.circuito?.circuito || "N/A"}
                        </p>

                        <div class="mt-4 text-center">

                            <div class="text-6xl font-bold text-green-400">
                                ${data.probabilidad_ganar}
                            </div>

                            <p class="text-zinc-400 mt-2">
                                Probabilidad estimada de victoria
                            </p>

                        </div>

                    </div>
                `;

            });

    } catch(error) {

        console.error(error);

        panel.innerHTML = `
            <div class="bg-zinc-900 border border-red-600 rounded-xl p-6 text-red-400">
                Error al cargar las predicciones
            </div>
        `;
    }
}