/* Функция выводит на место тега Р информацию в браузере при нажатии кнопки (тега button)*/ 
function showInfo(){
  /*обращение к тегу р .textContent - вставляет указанную информацию на место тега р*/
  document.getElementById('out').textContent= "Браузер:" + navigator.userAgent +"\n" + " Язык: " + navigator.language +"  Имя браузера:" + navigator.appName + "Версия браузера:" + navigator.appVersion;
}

function press(){
  location.reload();//перезагрузает страницу
}
function goTo(){
  location.href='https://www.google.com';
  //location.assign('https://www.google.com');
  //window.location.replace('https://www.google.com');
}

function info(){
  document.getElementById('out1').textContent= "Ширина экрана:" + screen.width +"\n" + " Высота экрана: " + screen.height +"  Ширина экрана без панели задач:" + screen.availWidth + "Высота экрана без панели задач:" + screen.availHeight;
}
function openWin(){
  window.open('https://google.com', 'google', 'width=500, height=400');
}