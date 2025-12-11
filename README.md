El proyecto esta repartido en una serie de carpetas de java script, las carpetas son.
src/data/format/logic.
y tienen los siguientes archivos.

 report.js 
 lo que hace este archivo es primero los revisa con normalize para que estén bien escritos, después con totals hace la suma y el promedio, luego con byCategory ordena las categorías de mayor a menor, arma un reporte bonito con renderReport y lo muestra en la pantalla con console.log; y si algo sale mal, simplemente dice Error al generar reporte en la consola.

 loader.js 
 este archivo revisa si es una lista, luego verifica si todos los datos estan bien y coinciden como el nombre de categoria o el monto sea un numero. Al final devuelve una nueva lista con objetos que tienen la categoría y el monto correcto.

 summary.js 
 Ese código hace dos cosas. La primera función junta todos los números y saca un total, luego divide para sacar un promedio, ya. La segunda función agarra las categorías, les suma la plata y después las ordena para ver cuál tiene más. Al final solo devuelve listas con nombres y montos.

 text.js 

Este código hace un reporte. Primero convierte los números en formato de dinero. Después escribe el título, la fecha y cuántos datos hay. Luego pone el total y el promedio. Al final lista las categorías con su plata. Devuelve todo ese texto para mostrarlo en la consola.


