$(function(){
  const saldoKey='saldoCuenta';
  const movKey='ultimoMovimiento';
  function getSaldo(){ return parseInt(localStorage.getItem(saldoKey)) || 60000; }
  function setSaldo(v){ localStorage.setItem(saldoKey, v); }
  function setMsg(target, type, text){ $(target).html('<div class="alert alert-'+type+'">'+text+'</div>'); }
  if($('#saldo').length){ $('#saldo').text('$'+getSaldo()); }
  if($('#formLogin').length){
    $('#formLogin').on('submit', function(e){
      e.preventDefault();
      const email=$('#email').val();
      const password=$('#password').val();
      if(email==='admin@wallet.com' && password==='1234'){
        setMsg('#msgLogin','success','Login correcto');
        setTimeout(function(){ window.location.href='menu.html'; },1000);
      } else {
        setMsg('#msgLogin','danger','Email o contraseña incorrectos');
      }
    });
  }
  if($('#btnDepositar').length){
    $('#btnDepositar').on('click', function(){
      setMsg('#msgMenu','info','redirigiendo a depositar');
      setTimeout(function(){ window.location.href='deposit.html'; },1000);
    });
    $('#btnEnviar').on('click', function(){
      setMsg('#msgMenu','info','redirigiendo a enviar dinero');
      setTimeout(function(){ window.location.href='sendmoney.html'; },1000);
    });
    $('#btnMovimientos').on('click', function(){
      setMsg('#msgMenu','info','redirigiendo a últimos movimientos');
      setTimeout(function(){ window.location.href='transactions.html'; },1000);
    });
  }
  if($('#formDeposito').length){
    $('#formDeposito').on('submit', function(e){
      e.preventDefault();
      const amount = parseInt($('#depositAmount').val());
      let saldo = getSaldo();
      if(!amount || amount<=0){ setMsg('#msgDeposito','danger','Debe ingresar un monto válido'); return; }
      saldo += amount; setSaldo(saldo); localStorage.setItem(movKey, 'Depósito +$'+amount);
      setMsg('#msgDeposito','success','Depósito realizado. Nuevo saldo: $'+saldo);
      setTimeout(function(){ window.location.href='menu.html'; },1200);
    });
  }
  if($('#btnNuevoContacto').length){
    const modal = new bootstrap.Modal(document.getElementById('modalContacto'));
    const contacts = ['John Doe','Jane Smith','Pedro Pérez','Ana López'];
    $('#searchContact').on('keyup', function(){
      const q = $(this).val().toLowerCase();
      $('.contacto-item').each(function(){ $(this).toggle($(this).text().toLowerCase().includes(q)); });
    });
    $('#btnNuevoContacto').on('click', function(){ modal.show(); });
    $('#btnGuardarContacto').on('click', function(){
      const nombre = $('#nuevoNombre').val();
      const cbu = $('#nuevoCBU').val();
      const alias = $('#nuevoAlias').val();
      const banco = $('#nuevoBanco').val();
      if(!nombre || !cbu || !alias || !banco){ setMsg('#msgTransferencia','danger','Complete todos los campos del contacto'); return; }
      $('#contactList').append('<li class="list-group-item contacto-item">'+nombre+' - CBU: '+cbu+' - Alias: '+alias+' - Banco: '+banco+'</li>');
      modal.hide(); setMsg('#msgTransferencia','success','Contacto agregado correctamente');
    });
    $('#btnEnviarDinero').on('click', function(){
      const monto = parseInt($('#montoTransferir').val());
      let saldo = getSaldo();
      if(!monto || monto<=0){ setMsg('#msgTransferencia','danger','Ingrese un monto válido'); return; }
      if(monto > saldo){ setMsg('#msgTransferencia','danger','Saldo insuficiente'); return; }
      saldo -= monto; setSaldo(saldo); localStorage.setItem(movKey, 'Transferencia -$'+monto);
      setMsg('#msgTransferencia','success','Transferencia realizada con éxito. Nuevo saldo: $'+saldo);
      setTimeout(function(){ window.location.href='menu.html'; },1200);
    });
    $('#contactList').on('click', '.contacto-item', function(){
      $('#contactList .contacto-item').removeClass('active');
      $(this).addClass('active');
    });
  }
  if($('#listaMovimientos').length){
    const ultimo = localStorage.getItem(movKey);
    if(ultimo){ $('#listaMovimientos').prepend('<li class="list-group-item d-flex justify-content-between"><span>Última operación</span><span class="text-primary">'+ultimo+'</span></li>'); }
    $('#msgMovimientos').hide().fadeIn(500);
  }
});