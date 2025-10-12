(function(){
    var script = {
 "start": "this.init(); this.visibleComponentsIfPlayerFlagEnabled([this.IconButton_EE9FBAB2_E389_8E06_41D7_903ABEDD153A], 'gyroscopeAvailable'); this.syncPlaylists([this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist,this.mainPlayList]); this.playList_DD1FE331_C4E0_34E0_41C1_C2F0D151964C.set('selectedIndex', 0); if(!this.get('fullscreenAvailable')) { [this.IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0].forEach(function(component) { component.set('visible', false); }) }",
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "backgroundPreloadEnabled": true,
 "id": "rootPlayer",
 "mobileMipmappingEnabled": false,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "children": [
  "this.MainViewer",
  "this.Container_EF8F8BD8_E386_8E03_41E3_4CF7CC1F4D8E",
  "this.Container_0DD1BF09_1744_0507_41B3_29434E440055",
  "this.Container_1B9AAD00_16C4_0505_41B5_6F4AE0747E48",
  "this.Container_062AB830_1140_E215_41AF_6C9D65345420",
  "this.Container_23F0F7B8_0C0A_629D_418A_F171085EFBF8",
  "this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15",
  "this.Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7",
  "this.Container_2F8BB687_0D4F_6B7F_4190_9490D02FBC41",
  "this.Container_2820BA13_0D5D_5B97_4192_AABC38F6F169",
  "this.Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E",
  "this.Container_06C41BA5_1140_A63F_41AE_B0CBD78DEFDC",
  "this.Image_C25A6D86_D0C5_891A_41D9_8FE63628FCCE",
  "this.Image_812A570B_944F_0B81_41C4_E2E2DE932176"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 20,
 "paddingLeft": 0,
 "vrPolyfillScale": 0.87,
 "propagateClick": true,
 "defaultVRPointer": "laser",
 "scripts": {
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ var item = items[i]; if(item.get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return item; } } },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if (timeoutUserInteractionID) clearTimeout(timeoutUserInteractionID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return audio; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } return this.playGlobalAudio(audio, endCallback); },
  "openLink": function(url, name){  if(url == location.href) { return; } var isElectron = (window && window.process && window.process.versions && window.process.versions['electron']) || (navigator && navigator.userAgent && navigator.userAgent.indexOf('Electron') >= 0); if (name == '_blank' && isElectron) { if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf' || url.startsWith('file://')) { var shell = window.require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else if(isElectron && (name == '_top' || name == '_self')) { window.location = url; } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "getOverlays": function(media){  switch(media.get('class')){ case 'Panorama': var overlays = media.get('overlays').concat() || []; var frames = media.get('frames'); for(var j = 0; j<frames.length; ++j){ overlays = overlays.concat(frames[j].get('overlays') || []); } return overlays; case 'Video360': case 'Map': return media.get('overlays') || []; default: return []; } },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "pauseGlobalAudios": function(caller, exclude){  if (window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; if (window.pauseGlobalAudiosList == undefined) window.pauseGlobalAudiosList = []; if (caller in window.pauseGlobalAudiosState) { return; } var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if (window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); var audiosPaused = []; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = 0; j<objAudios.length; ++j) { var a = objAudios[j]; if(audiosPaused.indexOf(a) == -1) audiosPaused.push(a); } } window.pauseGlobalAudiosState[caller] = audiosPaused; for (var i = 0, count = audios.length; i < count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); audiosPaused.push(a); } } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "setStartTimeVideoSync": function(video, player){  this.setStartTimeVideo(video, player.get('currentTime')); },
  "historyGoForward": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.forward(); } },
  "getPlayListItemByMedia": function(playList, media){  var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media) return item; } return undefined; },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var buttons = player.get('buttonPlayPause'); if(typeof buttons !== 'undefined' && player.get('state') == 'playing'){ if(!Array.isArray(buttons)) buttons = [buttons]; for(var i = 0; i<buttons.length; ++i) buttons[i].set('pressed', true); } },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "historyGoBack": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.back(); } },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined || !(caller in window.pauseGlobalAudiosState)) return; var audiosPaused = window.pauseGlobalAudiosState[caller]; delete window.pauseGlobalAudiosState[caller]; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = audiosPaused.length-1; j>=0; --j) { var a = audiosPaused[j]; if(objAudios.indexOf(a) != -1) audiosPaused.splice(j, 1); } } for (var i = 0, count = audiosPaused.length; i<count; ++i) { var a = audiosPaused[i]; if (a.get('state') == 'paused') a.play(); } },
  "autotriggerAtStart": function(playList, callback, once){  var onChange = function(event){ callback(); if(once == true) playList.unbind('change', onChange, this); }; playList.bind('change', onChange, this); },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return audio; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); return audio; },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose.call(this, true); } }; var onBeginFunction = function() { item.unbind('begin', onBeginFunction, self); var media = item.get('media'); if(media.get('class') != 'Panorama' || (media.get('camera') != undefined && media.get('camera').get('initialSequence') != undefined)){ player.bind('stateChange', stateChangeFunction, self); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose.call(this, false); } }; var disposeCallback = function(){ dispose.call(this, false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, this); }; itemDispatcher.bind('end', restoreInitialPositionFunction, this); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } if(player){ item.unbind('begin', onBeginFunction, this); player.unbind('stateChange', stateChangeFunction, this); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, this); } } if(sameViewerArea){ var currentMedia = this.getMediaFromPlayer(player); if(currentMedia == undefined || currentMedia == item.get('media')){ playListDispatcher.set('selectedIndex', indexDispatcher); } if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, this); } else{ viewerArea.set('visible', viewerVisibility); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { mediaDispatcher = this.getMediaFromPlayer(currentPlayer); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var player = item.get('player'); var viewerArea = player.get('viewerArea'); var viewerVisibility = viewerArea.get('visible'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var buttons = []; var addButtons = function(property){ var value = player.get(property); if(value == undefined) return; if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } if(player != itemDispatcher.get('player') || !mediaDispatcherByParam){ item.bind('begin', onBeginFunction, self); } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "getMediaFromPlayer": function(player){  switch(player.get('class')){ case 'PanoramaPlayer': return player.get('panorama') || player.get('video'); case 'VideoPlayer': case 'Video360Player': return player.get('video'); case 'PhotoAlbumPlayer': return player.get('photoAlbum'); case 'MapPlayer': return player.get('map'); } },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction.call(this); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); if(endObject == undefined) endObject = camera.get('idleSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "getPixels": function(value){  var result = new RegExp('((\\+|\\-)?\\d+(\\.\\d*)?)(px|vw|vh|vmin|vmax)?', 'i').exec(value); if (result == undefined) { return 0; } var num = parseFloat(result[1]); var unit = result[4]; var vw = this.rootPlayer.get('actualWidth') / 100; var vh = this.rootPlayer.get('actualHeight') / 100; switch(unit) { case 'vw': return num * vw; case 'vh': return num * vh; case 'vmin': return num * Math.min(vw, vh); case 'vmax': return num * Math.max(vw, vh); default: return num; } },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "init": function(){  if(!Object.hasOwnProperty('values')) { Object.values = function(o){ return Object.keys(o).map(function(e) { return o[e]; }); }; } var history = this.get('data')['history']; var playListChangeFunc = function(e){ var playList = e.source; var index = playList.get('selectedIndex'); if(index < 0) return; var id = playList.get('id'); if(!history.hasOwnProperty(id)) history[id] = new HistoryData(playList); history[id].add(index); }; var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i) { var playList = playLists[i]; playList.bind('change', playListChangeFunc, this); } },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  var keepVisibility = this.getKey('keepVisibility_' + component.get('id')); if(keepVisibility) return; this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "triggerOverlay": function(overlay, eventName){  if(overlay.get('areas') != undefined) { var areas = overlay.get('areas'); for(var i = 0; i<areas.length; ++i) { areas[i].trigger(eventName); } } else { overlay.trigger(eventName); } },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, exclude){  var self = this; var item = playList.get('items')[index]; var media = item.get('media'); var player = item.get('player'); var caller = media.get('id'); var endFunc = function(){ if(playList.get('selectedIndex') != index) { if(hasState){ player.unbind('stateChange', stateChangeFunc, self); } self.resumeGlobalAudios(caller); } }; var stateChangeFunc = function(event){ var state = event.data.state; if(state == 'stopped'){ this.resumeGlobalAudios(caller); } else if(state == 'playing'){ this.pauseGlobalAudios(caller, exclude); } }; var mediaClass = media.get('class'); var hasState = mediaClass == 'Video360' || mediaClass == 'Video'; if(hasState){ player.bind('stateChange', stateChangeFunc, this); } this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunc, endFunc); },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "initGA": function(){  var sendFunc = function(category, event, label) { ga('send', 'event', category, event, label); }; var media = this.getByClassName('Panorama'); media = media.concat(this.getByClassName('Video360')); media = media.concat(this.getByClassName('Map')); for(var i = 0, countI = media.length; i<countI; ++i){ var m = media[i]; var mediaLabel = m.get('label'); var overlays = this.getOverlays(m); for(var j = 0, countJ = overlays.length; j<countJ; ++j){ var overlay = overlays[j]; var overlayLabel = overlay.get('data') != undefined ? mediaLabel + ' - ' + overlay.get('data')['label'] : mediaLabel; switch(overlay.get('class')) { case 'HotspotPanoramaOverlay': case 'HotspotMapOverlay': var areas = overlay.get('areas'); for (var z = 0; z<areas.length; ++z) { areas[z].bind('click', sendFunc.bind(this, 'Hotspot', 'click', overlayLabel), this); } break; case 'CeilingCapPanoramaOverlay': case 'TripodCapPanoramaOverlay': overlay.bind('click', sendFunc.bind(this, 'Cap', 'click', overlayLabel), this); break; } } } var components = this.getByClassName('Button'); components = components.concat(this.getByClassName('IconButton')); for(var i = 0, countI = components.length; i<countI; ++i){ var c = components[i]; var componentLabel = c.get('data')['name']; c.bind('click', sendFunc.bind(this, 'Skin', 'click', componentLabel), this); } var items = this.getByClassName('PlayListItem'); var media2Item = {}; for(var i = 0, countI = items.length; i<countI; ++i) { var item = items[i]; var media = item.get('media'); if(!(media.get('id') in media2Item)) { item.bind('begin', sendFunc.bind(this, 'Media', 'play', media.get('label')), this); media2Item[media.get('id')] = item; } } },
  "getPanoramaOverlayByName": function(panorama, name){  var overlays = this.getOverlays(panorama); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } return undefined; },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties, stopAudios){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); if(stopAudios) { self.resumeGlobalAudios(); } }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); if(stopAudios) { this.pauseGlobalAudios(); } popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "changeBackgroundWhilePlay": function(playList, index, color){  var stopFunction = function(event){ playListItem.unbind('stop', stopFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playListItem.bind('stop', stopFunction, this); } },
  "registerKey": function(key, value){  window[key] = value; },
  "getMediaWidth": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxW=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('width') > maxW) maxW = r.get('width'); } return maxW; }else{ return r.get('width') } default: return media.get('width'); } },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, stopAudios){  var self = this; var closeFunction = function(){ playList.set('selectedIndex', -1); self.MainViewer.set('toolTipEnabled', true); if(stopAudios) { self.resumeGlobalAudios(); } this.resumePlayers(playersPaused, !stopAudios); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var getWinValue = function(property){ return w.get(property) || 0; }; var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = self.getMediaWidth(media); var mediaHeight = self.getMediaHeight(media); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = getWinValue('footerHeight'); var headerHeight = getWinValue('headerHeight'); if(!headerHeight) { var closeButtonHeight = getWinValue('closeButtonIconHeight') + getWinValue('closeButtonPaddingTop') + getWinValue('closeButtonPaddingBottom'); var titleHeight = self.getPixels(getWinValue('titleFontSize')) + getWinValue('titlePaddingTop') + getWinValue('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += getWinValue('headerPaddingTop') + getWinValue('headerPaddingBottom'); } var contentWindowWidth = windowWidth - getWinValue('bodyPaddingLeft') - getWinValue('bodyPaddingRight') - getWinValue('paddingLeft') - getWinValue('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - getWinValue('bodyPaddingTop') - getWinValue('bodyPaddingBottom') - getWinValue('paddingTop') - getWinValue('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + getWinValue('bodyPaddingLeft') + getWinValue('bodyPaddingRight') + getWinValue('paddingLeft') + getWinValue('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + getWinValue('bodyPaddingTop') + getWinValue('bodyPaddingBottom') + getWinValue('paddingTop') + getWinValue('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - getWinValue('actualWidth')) * 0.5); w.set('y', (parentHeight - getWinValue('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var mediaClass = media.get('class'); var isVideo = mediaClass == 'Video' || mediaClass == 'Video360'; playList.set('selectedIndex', 0); if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); playList.get('items')[0].get('player').play(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); if(stopAudios) { this.pauseGlobalAudios(); } var playersPaused = this.pauseCurrentPlayers(!stopAudios); w.bind('close', closeFunction, this); w.show(this, true); },
  "setMainMediaByIndex": function(index){  var item = undefined; if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); item = this.mainPlayList.get('items')[index]; } return item; },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "setStartTimeVideo": function(video, time){  var items = this.getPlayListItems(video); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; var player = item.get('player'); if(player.get('video') == video && player.get('state') == 'playing') { player.seek(time); } else { startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } } },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "unregisterKey": function(key){  delete window[key]; },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "shareWhatsapp": function(url){  window.open('https://api.whatsapp.com/send/?text=' + encodeURIComponent(url), '_blank'); },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; if(this.getPlayListItemByMedia(playList, media) != undefined) return playList; } return undefined; },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchDevice') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "getMediaHeight": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxH=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('height') > maxH) maxH = r.get('height'); } return maxH; }else{ return r.get('height') } default: return media.get('height'); } },
  "setOverlayBehaviour": function(overlay, media, action){  var executeFunc = function() { switch(action){ case 'triggerClick': this.triggerOverlay(overlay, 'click'); break; case 'stop': case 'play': case 'pause': overlay[action](); break; case 'togglePlayPause': case 'togglePlayStop': if(overlay.get('state') == 'playing') overlay[action == 'togglePlayPause' ? 'pause' : 'stop'](); else overlay.play(); break; } if(window.overlaysDispatched == undefined) window.overlaysDispatched = {}; var id = overlay.get('id'); window.overlaysDispatched[id] = true; setTimeout(function(){ delete window.overlaysDispatched[id]; }, 2000); }; if(window.overlaysDispatched != undefined && overlay.get('id') in window.overlaysDispatched) return; var playList = this.getPlayListWithMedia(media, true); if(playList != undefined){ var item = this.getPlayListItemByMedia(playList, media); if(playList.get('items').indexOf(item) != playList.get('selectedIndex')){ var beginFunc = function(e){ item.unbind('begin', beginFunc, this); executeFunc.call(this); }; item.bind('begin', beginFunc, this); return; } } executeFunc.call(this); },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "existsKey": function(key){  return key in window; },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "keepComponentVisibility": function(component, keep){  var key = 'keepVisibility_' + component.get('id'); var value = this.getKey(key); if(value == undefined && keep) { this.registerKey(key, keep); } else if(value != undefined && !keep) { this.unregisterKey(key); } },
  "getKey": function(key){  return window[key]; }
 },
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "downloadEnabled": false,
 "verticalAlign": "top",
 "buttonToggleFullscreen": "this.IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0",
 "height": "100%",
 "class": "Player",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "buttonToggleMute": "this.IconButton_EED073D3_E38A_9E06_41E1_6CCC9722545D",
 "mouseWheelEnabled": true,
 "paddingBottom": 0,
 "desktopMipmappingEnabled": false,
 "data": {
  "name": "Player468"
 },
 "overflow": "visible",
 "shadow": false,
 "definitions": [{
 "duration": 3000,
 "label": "Master WIC 2",
 "id": "photo_C451EE77_D0CF_8BFA_41DE_1783C60A93AB",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C451EE77_D0CF_8BFA_41DE_1783C60A93AB.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C451EE77_D0CF_8BFA_41DE_1783C60A93AB_t.png"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "camera_DE34A381_C4E0_3BA3_41E5_B2CEA955CB78",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -26.13,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "camera_DEAC4364_C4E0_3B60_41E1_AC27DEB81BE4",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 40.45,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "items": [
  {
   "media": "this.panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_CD176440_C365_6C6B_41C1_2BD539470552",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CD176440_C365_6C6B_41C1_2BD539470552_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_CD1686F1_C365_2C2D_41E6_051C179CE191",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_CD0840C3_C365_246D_41DF_9427AD5928C9",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.album_CC470372_C367_242F_41BF_07B69D794AED",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 0)",
   "player": "this.MainViewerPhotoAlbumPlayer",
   "end": "this.trigger('tourEnded')",
   "class": "PhotoAlbumPlayListItem"
  }
 ],
 "id": "mainPlayList",
 "class": "PlayList"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_camera",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "duration": 3000,
 "label": "Upper Bathroom 6",
 "id": "photo_C44D3836_D0CE_B77B_41E0_66ECC2810DC8",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C44D3836_D0CE_B77B_41E0_66ECC2810DC8.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C44D3836_D0CE_B77B_41E0_66ECC2810DC8_t.png"
},
{
 "duration": 3000,
 "label": "Entryway 1",
 "id": "photo_C6BBF737_D0CD_7979_4192_F436F3EC25F2",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C6BBF737_D0CD_7979_4192_F436F3EC25F2.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C6BBF737_D0CD_7979_4192_F436F3EC25F2_t.png"
},
{
 "adjacentPanoramas": [
  {
   "yaw": 153.87,
   "backwardYaw": -55.56,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_CD176440_C365_6C6B_41C1_2BD539470552",
   "distance": 1
  }
 ],
 "hfovMin": "120%",
 "hfov": 360,
 "id": "panorama_CD1686F1_C365_2C2D_41E6_051C179CE191",
 "thumbnailUrl": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_t.jpg",
 "label": "Powder Room ",
 "pitch": 0,
 "partial": false,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/f/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/f/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/u/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/u/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/r/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/r/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/b/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/b/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/d/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/d/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/l/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/l/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_t.jpg",
   "class": "CubicPanoramaFrame"
  }
 ],
 "vfov": 180,
 "cardboardMenu": "this.Menu_DD089331_C4E0_34E0_41CF_2BF7F78F3830",
 "overlays": [
  "this.overlay_D6AF98BE_C365_6417_41E8_53216B45167F"
 ]
},
{
 "duration": 5000,
 "label": "1",
 "id": "album_CC470372_C367_242F_41BF_07B69D794AED_0",
 "class": "Photo",
 "width": 3840,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_CC470372_C367_242F_41BF_07B69D794AED_0.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 2557,
 "thumbnailUrl": "media/album_CC470372_C367_242F_41BF_07B69D794AED_0_t.png"
},
{
 "duration": 3000,
 "label": "Pooja 2",
 "id": "photo_C45D2A39_D0CE_8B76_41D9_D8F059C336CA",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C45D2A39_D0CE_8B76_41D9_D8F059C336CA.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1706,
 "thumbnailUrl": "media/photo_C45D2A39_D0CE_8B76_41D9_D8F059C336CA_t.png"
},
{
 "adjacentPanoramas": [
  {
   "yaw": -167.44,
   "backwardYaw": 86.55,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F",
   "distance": 1
  }
 ],
 "hfovMin": "120%",
 "hfov": 360,
 "id": "panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976",
 "thumbnailUrl": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_t.jpg",
 "label": "Ensuite",
 "pitch": 0,
 "partial": false,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/f/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/f/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/u/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/u/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/r/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/r/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/b/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/b/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/d/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/d/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/l/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/l/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_t.jpg",
   "class": "CubicPanoramaFrame"
  }
 ],
 "vfov": 180,
 "cardboardMenu": "this.Menu_DD089331_C4E0_34E0_41CF_2BF7F78F3830",
 "overlays": [
  "this.overlay_CBD72DBA_C4E0_2FE0_41E1_3E4EF72E3E43"
 ]
},
{
 "duration": 5000,
 "label": "7",
 "id": "album_CC470372_C367_242F_41BF_07B69D794AED_6",
 "class": "Photo",
 "width": 3840,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_CC470372_C367_242F_41BF_07B69D794AED_6.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 2557,
 "thumbnailUrl": "media/album_CC470372_C367_242F_41BF_07B69D794AED_6_t.png"
},
{
 "duration": 5000,
 "label": "8",
 "id": "album_CC470372_C367_242F_41BF_07B69D794AED_7",
 "class": "Photo",
 "width": 3840,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_CC470372_C367_242F_41BF_07B69D794AED_7.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 2557,
 "thumbnailUrl": "media/album_CC470372_C367_242F_41BF_07B69D794AED_7_t.png"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "camera_DE7BD374_C4E0_3B60_41D0_2D93989B3DA6",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 114.31,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "duration": 3000,
 "label": "Dining -2",
 "id": "photo_C4478F17_D0CE_893A_41B1_0F83F842C8F5",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4478F17_D0CE_893A_41B1_0F83F842C8F5.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4478F17_D0CE_893A_41B1_0F83F842C8F5_t.png"
},
{
 "items": [
  {
   "media": "this.panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 0, 1)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_CD176440_C365_6C6B_41C1_2BD539470552",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 1, 2)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CD176440_C365_6C6B_41C1_2BD539470552_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_CD1686F1_C365_2C2D_41E6_051C179CE191",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 2, 3)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 3, 4)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 4, 5)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 5, 6)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_CD0840C3_C365_246D_41DF_9427AD5928C9",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 6, 7)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 7, 8)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 8, 9)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 9, 0)",
   "media": "this.album_CC470372_C367_242F_41BF_07B69D794AED",
   "player": "this.MainViewerPhotoAlbumPlayer",
   "class": "PhotoAlbumPlayListItem"
  }
 ],
 "id": "ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist",
 "class": "PlayList"
},
{
 "duration": 3000,
 "label": "MAster Bedroom 3",
 "id": "photo_C44765EE_D0CF_98EA_41C3_D90596315BB7",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C44765EE_D0CF_98EA_41C3_D90596315BB7.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C44765EE_D0CF_98EA_41C3_D90596315BB7_t.png"
},
{
 "duration": 5000,
 "label": "10",
 "id": "album_CC470372_C367_242F_41BF_07B69D794AED_9",
 "class": "Photo",
 "width": 3840,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_CC470372_C367_242F_41BF_07B69D794AED_9.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 2557,
 "thumbnailUrl": "media/album_CC470372_C367_242F_41BF_07B69D794AED_9_t.png"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "camera_DED2B349_C4E0_34A0_41C1_8EED562042AB",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 104.26,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "duration": 3000,
 "label": "Laundry",
 "id": "photo_C4E2B10E_D0CE_992A_41E7_DF5B60DD4C98",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4E2B10E_D0CE_992A_41E7_DF5B60DD4C98.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4E2B10E_D0CE_992A_41E7_DF5B60DD4C98_t.png"
},
{
 "adjacentPanoramas": [
  {
   "yaw": -65.69,
   "backwardYaw": -56.58,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89",
   "distance": 1
  },
  {
   "yaw": 129.76,
   "backwardYaw": -139.55,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_CD0840C3_C365_246D_41DF_9427AD5928C9",
   "distance": 1
  }
 ],
 "hfovMin": "120%",
 "hfov": 360,
 "id": "panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63",
 "thumbnailUrl": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_t.jpg",
 "label": "Office ",
 "pitch": 0,
 "partial": false,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/f/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/f/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/u/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/u/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/r/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/r/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/b/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/b/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/d/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/d/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/l/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/l/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "thumbnailUrl": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_t.jpg"
  }
 ],
 "vfov": 180,
 "cardboardMenu": "this.Menu_DD089331_C4E0_34E0_41CF_2BF7F78F3830",
 "overlays": [
  "this.overlay_D50E2A35_C365_E415_41CD_FB73F0F13772",
  "this.overlay_D692A2F9_C365_641D_41E1_33EF8B6837CF"
 ]
},
{
 "duration": 3000,
 "label": "Living Room - 1",
 "id": "photo_C45D8779_D0CF_B9E9_41E3_EFFC1A1EBC17",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C45D8779_D0CF_B9E9_41E3_EFFC1A1EBC17.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C45D8779_D0CF_B9E9_41E3_EFFC1A1EBC17_t.png"
},
{
 "duration": 3000,
 "label": "Media Room -3",
 "id": "photo_C4AA223A_D0CE_9B6B_41E1_B640D5589C4A",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4AA223A_D0CE_9B6B_41E1_B640D5589C4A.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4AA223A_D0CE_9B6B_41E1_B640D5589C4A_t.png"
},
{
 "duration": 5000,
 "label": "12",
 "id": "album_CC470372_C367_242F_41BF_07B69D794AED_11",
 "class": "Photo",
 "width": 3840,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_CC470372_C367_242F_41BF_07B69D794AED_11.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 2557,
 "thumbnailUrl": "media/album_CC470372_C367_242F_41BF_07B69D794AED_11_t.png"
},
{
 "duration": 3000,
 "label": "Alfresco -1",
 "id": "photo_C4482410_D0CF_9F37_41D2_44F4BE2E93B7",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4482410_D0CF_9F37_41D2_44F4BE2E93B7.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4482410_D0CF_9F37_41D2_44F4BE2E93B7_t.png"
},
{
 "duration": 3000,
 "label": "Master Ensuite 3",
 "id": "photo_C443FB8E_D0CE_892A_41E6_9F4A4ED38178",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C443FB8E_D0CE_892A_41E6_9F4A4ED38178.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C443FB8E_D0CE_892A_41E6_9F4A4ED38178_t.png"
},
{
 "adjacentPanoramas": [
  {
   "yaw": 86.55,
   "backwardYaw": -167.44,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976",
   "distance": 1
  },
  {
   "yaw": -75.74,
   "backwardYaw": 70.99,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_CD0840C3_C365_246D_41DF_9427AD5928C9",
   "distance": 1
  }
 ],
 "hfovMin": "120%",
 "hfov": 360,
 "id": "panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F",
 "thumbnailUrl": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_t.jpg",
 "label": "WIC ",
 "pitch": 0,
 "partial": false,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/f/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/f/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/u/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/u/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/r/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/r/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/b/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/b/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/d/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/d/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/l/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/l/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_t.jpg",
   "class": "CubicPanoramaFrame"
  }
 ],
 "vfov": 180,
 "cardboardMenu": "this.Menu_DD089331_C4E0_34E0_41CF_2BF7F78F3830",
 "overlays": [
  "this.overlay_D65F28D3_C36B_246D_41DF_37E9781A9C2E",
  "this.overlay_D97E20B3_C36C_E42D_41E5_AAE248A69A45"
 ]
},
{
 "duration": 3000,
 "label": "Kitchen - 6",
 "id": "photo_C4AB210D_D0CE_992E_41D4_02FDF045D266",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4AB210D_D0CE_992E_41D4_02FDF045D266.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4AB210D_D0CE_992E_41D4_02FDF045D266_t.png"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "camera_DE468381_C4E0_3BA3_41D5_A0A5C2CD1BD3",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 160.48,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_camera",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "duration": 3000,
 "label": "Kitchen -3",
 "id": "photo_C45A50BF_D0CE_B76A_41E9_F00A163CEDBB",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C45A50BF_D0CE_B76A_41E9_F00A163CEDBB.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C45A50BF_D0CE_B76A_41E9_F00A163CEDBB_t.png"
},
{
 "duration": 3000,
 "label": "Media Room-1",
 "id": "photo_C44D3883_D0CE_F71A_41E1_9C39DAF9E2A6",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C44D3883_D0CE_F71A_41E1_9C39DAF9E2A6.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C44D3883_D0CE_F71A_41E1_9C39DAF9E2A6_t.png"
},
{
 "duration": 3000,
 "label": "Dining 4",
 "id": "photo_C456FD56_D0CF_893A_41DE_852CF108515E",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C456FD56_D0CF_893A_41DE_852CF108515E.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1706,
 "thumbnailUrl": "media/photo_C456FD56_D0CF_893A_41DE_852CF108515E_t.png"
},
{
 "duration": 3000,
 "label": "Pantry Entry",
 "id": "photo_C4B892E6_D0CF_BB1A_41E4_6A64FEB1312C",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4B892E6_D0CF_BB1A_41E4_6A64FEB1312C.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4B892E6_D0CF_BB1A_41E4_6A64FEB1312C_t.png"
},
{
 "duration": 3000,
 "label": "Master Ensuite 1",
 "id": "photo_C4AB1293_D0CF_7B3A_41DB_61840B9BA876",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4AB1293_D0CF_7B3A_41DB_61840B9BA876.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4AB1293_D0CF_7B3A_41DB_61840B9BA876_t.png"
},
{
 "duration": 3000,
 "label": "Pooja",
 "id": "photo_C48B7613_D0CE_9B3A_41C7_F76677195D02",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C48B7613_D0CE_9B3A_41C7_F76677195D02.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C48B7613_D0CE_9B3A_41C7_F76677195D02_t.png"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "camera_DE684378_C4E0_3B61_41E4_55DB095CD1AF",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -128.72,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "duration": 3000,
 "label": "Media Room -2",
 "id": "photo_C452CD15_D0CE_893E_41DF_C186C9D541E8",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C452CD15_D0CE_893E_41DF_C186C9D541E8.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C452CD15_D0CE_893E_41DF_C186C9D541E8_t.png"
},
{
 "duration": 3000,
 "label": "Upper Bathroom 3",
 "id": "photo_C44BFED0_D0CE_8B36_41E5_F7B948728F77",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C44BFED0_D0CE_8B36_41E5_F7B948728F77.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C44BFED0_D0CE_8B36_41E5_F7B948728F77_t.png"
},
{
 "duration": 3000,
 "label": "WIL 1",
 "id": "photo_C45CA669_D0CE_9B16_41CE_6EA18705B428",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C45CA669_D0CE_9B16_41CE_6EA18705B428.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C45CA669_D0CE_9B16_41CE_6EA18705B428_t.png"
},
{
 "duration": 3000,
 "label": "Bed 4 - 3",
 "id": "photo_C4471988_D0CE_8916_41D5_0436260400B7",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4471988_D0CE_8916_41D5_0436260400B7.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4471988_D0CE_8916_41D5_0436260400B7_t.png"
},
{
 "duration": 3000,
 "label": "GF - Bathroom 1",
 "id": "photo_C4AB1ECE_D0CE_8B2B_41D6_42C293E9970E",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4AB1ECE_D0CE_8B2B_41D6_42C293E9970E.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4AB1ECE_D0CE_8B2B_41D6_42C293E9970E_t.png"
},
{
 "duration": 3000,
 "label": "Dining 3",
 "id": "photo_C45C2932_D0CF_897A_41E1_B93B292BB79D",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C45C2932_D0CF_897A_41E1_B93B292BB79D.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1706,
 "thumbnailUrl": "media/photo_C45C2932_D0CF_897A_41E1_B93B292BB79D_t.png"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "camera_DE12C396_C4E0_3BA1_4191_6DDF3CF0D0B6",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 124.44,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "duration": 3000,
 "label": "Pantry-2",
 "id": "photo_C4BA00C3_D0CF_971A_41B3_4B8A4FE2D0BA",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4BA00C3_D0CF_971A_41B3_4B8A4FE2D0BA.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4BA00C3_D0CF_971A_41B3_4B8A4FE2D0BA_t.png"
},
{
 "duration": 3000,
 "label": "Bed 3- 3",
 "id": "photo_C45943B4_D0CE_997E_41E1_8AE8EEABFAE1",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C45943B4_D0CE_997E_41E1_8AE8EEABFAE1.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C45943B4_D0CE_997E_41E1_8AE8EEABFAE1_t.png"
},
{
 "duration": 3000,
 "label": "Office 3",
 "id": "photo_C457C8BC_D0CF_B76F_41C3_871C80FAA288",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C457C8BC_D0CF_B76F_41C3_871C80FAA288.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C457C8BC_D0CF_B76F_41C3_871C80FAA288_t.png"
},
{
 "duration": 3000,
 "label": "Kitchen - 7",
 "id": "photo_C4594584_D0CE_991F_41E1_349DB01AFEE1",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4594584_D0CE_991F_41E1_349DB01AFEE1.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4594584_D0CE_991F_41E1_349DB01AFEE1_t.png"
},
{
 "duration": 3000,
 "label": "Entryway 2",
 "id": "photo_C473EBC5_D0CE_891E_41E6_8A018905DF16",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C473EBC5_D0CE_891E_41E6_8A018905DF16.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C473EBC5_D0CE_891E_41E6_8A018905DF16_t.png"
},
{
 "duration": 5000,
 "label": "5",
 "id": "album_CC470372_C367_242F_41BF_07B69D794AED_4",
 "class": "Photo",
 "width": 3840,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_CC470372_C367_242F_41BF_07B69D794AED_4.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 2557,
 "thumbnailUrl": "media/album_CC470372_C367_242F_41BF_07B69D794AED_4_t.png"
},
{
 "duration": 3000,
 "label": "Kitchen - 5",
 "id": "photo_C45EB9C4_D0CE_891E_41B3_58C233944432",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C45EB9C4_D0CE_891E_41B3_58C233944432.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C45EB9C4_D0CE_891E_41B3_58C233944432_t.png"
},
{
 "adjacentPanoramas": [
  {
   "yaw": 70.99,
   "backwardYaw": -75.74,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F",
   "distance": 1
  },
  {
   "yaw": -139.55,
   "backwardYaw": 129.76,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63",
   "distance": 1
  }
 ],
 "hfovMin": "120%",
 "hfov": 360,
 "id": "panorama_CD0840C3_C365_246D_41DF_9427AD5928C9",
 "thumbnailUrl": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_t.jpg",
 "label": "Bedroom ",
 "pitch": 0,
 "partial": false,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/f/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/f/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/u/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/u/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/r/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/r/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/b/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/b/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/d/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/d/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/l/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/l/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "thumbnailUrl": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_t.jpg"
  }
 ],
 "vfov": 180,
 "cardboardMenu": "this.Menu_DD089331_C4E0_34E0_41CF_2BF7F78F3830",
 "overlays": [
  "this.overlay_D153F3F4_C367_642B_41BC_859C5526973E",
  "this.overlay_D771311A_C37B_241F_41B2_82114CBD36CB"
 ]
},
{
 "duration": 3000,
 "label": "GF - Bathroom 2",
 "id": "photo_C45E839D_D0CE_F92E_41B2_614573FDF86F",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C45E839D_D0CE_F92E_41B2_614573FDF86F.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C45E839D_D0CE_F92E_41B2_614573FDF86F_t.png"
},
{
 "duration": 5000,
 "label": "6",
 "id": "album_CC470372_C367_242F_41BF_07B69D794AED_5",
 "class": "Photo",
 "width": 3840,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_CC470372_C367_242F_41BF_07B69D794AED_5.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 2557,
 "thumbnailUrl": "media/album_CC470372_C367_242F_41BF_07B69D794AED_5_t.png"
},
{
 "duration": 3000,
 "label": "Upper Lviing 2",
 "id": "photo_C451D60A_D0CF_9B2B_41C8_284620C12965",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C451D60A_D0CF_9B2B_41C8_284620C12965.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C451D60A_D0CF_9B2B_41C8_284620C12965_t.png"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "camera_DE9D2368_C4E0_3B60_41E3_32810A742B25",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 156.47,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "adjacentPanoramas": [
  {
   "yaw": -23.53,
   "backwardYaw": 51.28,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8",
   "distance": 1
  },
  {
   "yaw": -95.72,
   "backwardYaw": 49.62,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89",
   "distance": 1
  },
  {
   "yaw": -7.17,
   "backwardYaw": -19.52,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35",
   "distance": 1
  },
  {
   "yaw": -55.56,
   "backwardYaw": 153.87,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_CD1686F1_C365_2C2D_41E6_051C179CE191",
   "distance": 1
  }
 ],
 "hfovMin": "120%",
 "hfov": 360,
 "id": "panorama_CD176440_C365_6C6B_41C1_2BD539470552",
 "thumbnailUrl": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_t.jpg",
 "label": "Living Area ",
 "pitch": 0,
 "partial": false,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/f/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/f/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/u/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/u/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/r/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/r/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/b/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/b/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/d/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/d/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/l/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/l/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "thumbnailUrl": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_t.jpg"
  }
 ],
 "vfov": 180,
 "cardboardMenu": "this.Menu_DD089331_C4E0_34E0_41CF_2BF7F78F3830",
 "overlays": [
  "this.overlay_D2972CEC_C37D_3C3B_41E4_EAC1B0EF9016",
  "this.overlay_D5E8AFD7_C37F_3C15_41E6_995CEEEA76D0",
  "this.overlay_D0388F39_C37D_7C1D_41D6_4BD7309AFDF2",
  "this.overlay_D86A2B54_C365_646B_41DD_4B71E05CD1A2"
 ]
},
{
 "duration": 3000,
 "label": "Kitchen - 1",
 "id": "photo_C456B7AE_D0CE_996A_41E9_40D7304B4043",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C456B7AE_D0CE_996A_41E9_40D7304B4043.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C456B7AE_D0CE_996A_41E9_40D7304B4043_t.png"
},
{
 "duration": 3000,
 "label": "Living Room -2",
 "id": "photo_C4499B92_D0CF_893A_41C1_202FFB9A2DE8",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4499B92_D0CF_893A_41C1_202FFB9A2DE8.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4499B92_D0CF_893A_41C1_202FFB9A2DE8_t.png"
},
{
 "duration": 5000,
 "label": "2",
 "id": "album_CC470372_C367_242F_41BF_07B69D794AED_1",
 "class": "Photo",
 "width": 3840,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_CC470372_C367_242F_41BF_07B69D794AED_1.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 2557,
 "thumbnailUrl": "media/album_CC470372_C367_242F_41BF_07B69D794AED_1_t.png"
},
{
 "fieldOfViewOverlayInsideOpacity": 0.4,
 "maximumZoomFactor": 1.21,
 "minimumZoomFactor": 0.5,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/map_CC2B5314_C36C_E5EB_41D6_4B872DE5D319.png",
    "width": 3200,
    "class": "ImageResourceLevel",
    "height": 1800
   },
   {
    "url": "media/map_CC2B5314_C36C_E5EB_41D6_4B872DE5D319_lq.png",
    "width": 341,
    "class": "ImageResourceLevel",
    "height": 192,
    "tags": "preload"
   }
  ]
 },
 "label": "Floor Plan",
 "fieldOfViewOverlayRadiusScale": 0.3,
 "initialZoomFactor": 1,
 "fieldOfViewOverlayInsideColor": "#FFFFFF",
 "thumbnailUrl": "media/map_CC2B5314_C36C_E5EB_41D6_4B872DE5D319_t.png",
 "width": 5760,
 "fieldOfViewOverlayOutsideOpacity": 0,
 "id": "map_CC2B5314_C36C_E5EB_41D6_4B872DE5D319",
 "class": "Map",
 "fieldOfViewOverlayOutsideColor": "#000000",
 "scaleMode": "fit_inside",
 "height": 3240
},
{
 "duration": 3000,
 "label": "Bed 2 - 4",
 "id": "photo_C4ACCA36_D0CE_8B7A_41E6_9C0D4213BF7F",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4ACCA36_D0CE_8B7A_41E6_9C0D4213BF7F.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4ACCA36_D0CE_8B7A_41E6_9C0D4213BF7F_t.png"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_camera",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "duration": 3000,
 "label": "Pantry-1",
 "id": "photo_C4574BB6_D0CF_897A_41E3_D1F5C5013084",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4574BB6_D0CF_897A_41E3_D1F5C5013084.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4574BB6_D0CF_897A_41E3_D1F5C5013084_t.png"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "camera_DEC3734F_C4E0_34A0_41E1_85AC21213779",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -50.24,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "camera_DE56737F_C4E0_3B5F_4198_ABD69DCF8C97",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -130.38,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "duration": 3000,
 "label": "Pantry- 4",
 "id": "photo_C4A02D5D_D0CF_892E_41E1_D982601D8DE6",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4A02D5D_D0CF_892E_41E1_D982601D8DE6.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4A02D5D_D0CF_892E_41E1_D982601D8DE6_t.png"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_camera",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "camera_DE25038F_C4E0_3BBF_41D9_74D2297E67B8",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -93.45,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_camera",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "duration": 3000,
 "label": "Upper Bathroom 4",
 "id": "photo_C475B31C_D0CE_B92F_414E_7545866E3134",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C475B31C_D0CE_B92F_414E_7545866E3134.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C475B31C_D0CE_B92F_414E_7545866E3134_t.png"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "camera_DEFD7341_C4E0_34A0_41E6_DBAF8F2FB203",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 12.56,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "duration": 3000,
 "label": "Dining 2",
 "id": "photo_C44284F6_D0CF_F8FB_41D8_673A4FE30AE4",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C44284F6_D0CF_F8FB_41D8_673A4FE30AE4.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1706,
 "thumbnailUrl": "media/photo_C44284F6_D0CF_F8FB_41D8_673A4FE30AE4_t.png"
},
{
 "duration": 5000,
 "label": "13",
 "id": "album_CC470372_C367_242F_41BF_07B69D794AED_12",
 "class": "Photo",
 "width": 3840,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_CC470372_C367_242F_41BF_07B69D794AED_12.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 2557,
 "thumbnailUrl": "media/album_CC470372_C367_242F_41BF_07B69D794AED_12_t.png"
},
{
 "duration": 3000,
 "label": "Master Ensuite 2",
 "id": "photo_C449E701_D0CF_7916_41DB_7805F4D95C23",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C449E701_D0CF_7916_41DB_7805F4D95C23.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C449E701_D0CF_7916_41DB_7805F4D95C23_t.png"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "panorama_CD176440_C365_6C6B_41C1_2BD539470552_camera",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "viewerArea": "this.MainViewer",
 "buttonCardboardView": [
  "this.IconButton_EF7806FA_E38F_8606_41E5_5C4557EBCACB",
  "this.IconButton_1B9ADD00_16C4_0505_41B4_B043CA1AA270"
 ],
 "buttonToggleHotspots": "this.IconButton_EEEB3760_E38B_8603_41D6_FE6B11A3DA96",
 "displayPlaybackBar": true,
 "touchControlMode": "drag_rotation",
 "id": "MainViewerPanoramaPlayer",
 "gyroscopeVerticalDraggingEnabled": true,
 "class": "PanoramaPlayer",
 "buttonToggleGyroscope": "this.IconButton_EE9FBAB2_E389_8E06_41D7_903ABEDD153A",
 "mouseControlMode": "drag_acceleration"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "camera_DE8B636E_C4E0_3B60_41C8_C1CD16240D32",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 84.28,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "camera_DEE78347_C4E0_34A0_41AC_974EAA8D940D",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -109.01,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "duration": 3000,
 "label": "Upper Bathroom 1",
 "id": "photo_C447D57E_D0CE_99EA_41B6_A60D6F869B96",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C447D57E_D0CE_99EA_41B6_A60D6F869B96.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C447D57E_D0CE_99EA_41B6_A60D6F869B96_t.png"
},
{
 "duration": 3000,
 "label": "Master Bedroom 1",
 "id": "photo_C45F4D2F_D0CF_896A_41E1_6CBE5CC92C1C",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C45F4D2F_D0CF_896A_41E1_6CBE5CC92C1C.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C45F4D2F_D0CF_896A_41E1_6CBE5CC92C1C_t.png"
},
{
 "viewerArea": "this.MainViewer",
 "buttonNext": [
  "this.IconButton_23F037B7_0C0A_6293_41A2_C1707EE666E4",
  "this.IconButton_28BF3E40_0D4B_DBF0_41A3_D5D2941E6E14",
  "this.IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510"
 ],
 "id": "MainViewerPhotoAlbumPlayer",
 "class": "PhotoAlbumPlayer",
 "buttonPrevious": [
  "this.IconButton_23F7E7B7_0C0A_6293_419F_D3D84EB3AFBD",
  "this.IconButton_2BE71718_0D55_6990_41A5_73D31D902E1D",
  "this.IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482"
 ]
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_camera",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "duration": 5000,
 "label": "4",
 "id": "album_CC470372_C367_242F_41BF_07B69D794AED_3",
 "class": "Photo",
 "width": 3840,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_CC470372_C367_242F_41BF_07B69D794AED_3.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 2557,
 "thumbnailUrl": "media/album_CC470372_C367_242F_41BF_07B69D794AED_3_t.png"
},
{
 "duration": 3000,
 "label": "Dining - 4",
 "id": "photo_C442F78D_D0CF_792E_41DF_D61ADDCE3BA6",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C442F78D_D0CF_792E_41DF_D61ADDCE3BA6.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C442F78D_D0CF_792E_41DF_D61ADDCE3BA6_t.png"
},
{
 "fontFamily": "Arial",
 "backgroundColor": "#404040",
 "selectedFontColor": "#FFFFFF",
 "children": [
  {
   "label": "Foyer Room ",
   "click": "this.mainPlayList.set('selectedIndex', 0)",
   "class": "MenuItem"
  },
  {
   "label": "Living Area ",
   "click": "this.mainPlayList.set('selectedIndex', 1)",
   "class": "MenuItem"
  },
  {
   "label": "Powder Room ",
   "click": "this.mainPlayList.set('selectedIndex', 2)",
   "class": "MenuItem"
  },
  {
   "label": "Balcony ",
   "click": "this.mainPlayList.set('selectedIndex', 3)",
   "class": "MenuItem"
  },
  {
   "label": "Dining Room ",
   "click": "this.mainPlayList.set('selectedIndex', 4)",
   "class": "MenuItem"
  },
  {
   "label": "Office ",
   "click": "this.mainPlayList.set('selectedIndex', 5)",
   "class": "MenuItem"
  },
  {
   "label": "Bedroom ",
   "click": "this.mainPlayList.set('selectedIndex', 6)",
   "class": "MenuItem"
  },
  {
   "label": "WIC ",
   "click": "this.mainPlayList.set('selectedIndex', 7)",
   "class": "MenuItem"
  },
  {
   "label": "Ensuite",
   "click": "this.mainPlayList.set('selectedIndex', 8)",
   "class": "MenuItem"
  }
 ],
 "fontColor": "#FFFFFF",
 "rollOverBackgroundColor": "#000000",
 "id": "Menu_DD089331_C4E0_34E0_41CF_2BF7F78F3830",
 "class": "Menu",
 "rollOverFontColor": "#FFFFFF",
 "label": "Media",
 "opacity": 0.4,
 "rollOverOpacity": 0.8,
 "selectedBackgroundColor": "#202020"
},
{
 "viewerArea": "this.MapViewer",
 "movementMode": "constrained",
 "id": "MapViewerMapPlayer",
 "class": "MapPlayer"
},
{
 "duration": 3000,
 "label": "Office 1",
 "id": "photo_C45F6F96_D0CF_893A_41E1_D551983720C1",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C45F6F96_D0CF_893A_41E1_D551983720C1.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C45F6F96_D0CF_893A_41E1_D551983720C1_t.png"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_CD0840C3_C365_246D_41DF_9427AD5928C9"
  },
  {
   "yaw": 49.62,
   "backwardYaw": -95.72,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_CD176440_C365_6C6B_41C1_2BD539470552",
   "distance": 1
  },
  {
   "yaw": -56.58,
   "backwardYaw": -65.69,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63",
   "distance": 1
  }
 ],
 "hfovMin": "120%",
 "hfov": 360,
 "id": "panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89",
 "thumbnailUrl": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_t.jpg",
 "label": "Dining Room ",
 "pitch": 0,
 "partial": false,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/f/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/f/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/u/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/u/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/r/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/r/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/b/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/b/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/d/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/d/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/l/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/l/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "thumbnailUrl": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_t.jpg"
  }
 ],
 "vfov": 180,
 "cardboardMenu": "this.Menu_DD089331_C4E0_34E0_41CF_2BF7F78F3830",
 "overlays": [
  "this.overlay_D121735E_C365_2417_41D4_DF0806047F13",
  "this.overlay_D6CE68A1_C37B_242D_41C2_92557C13F4E3",
  "this.overlay_D1DFF728_C4E0_3CE0_41E6_09C55A472EE7"
 ]
},
{
 "duration": 3000,
 "label": "Living Room -3",
 "id": "photo_C44DFFEC_D0CF_88EE_41CC_6F08A8518399",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C44DFFEC_D0CF_88EE_41CC_6F08A8518399.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C44DFFEC_D0CF_88EE_41CC_6F08A8518399_t.png"
},
{
 "duration": 3000,
 "label": "Upper Bathroom 2",
 "id": "photo_C4562A73_D0CE_8BFA_41E5_8B0B0A680F55",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4562A73_D0CE_8BFA_41E5_8B0B0A680F55.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4562A73_D0CE_8BFA_41E5_8B0B0A680F55_t.png"
},
{
 "duration": 3000,
 "label": "Alfresco - 2",
 "id": "photo_C4761835_D0CF_9779_41DE_7EF55E3C8FE9",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4761835_D0CF_9779_41DE_7EF55E3C8FE9.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4761835_D0CF_9779_41DE_7EF55E3C8FE9_t.png"
},
{
 "duration": 3000,
 "label": "Bed 4 - WIC 1",
 "id": "photo_C4488DCA_D0CE_892A_41E4_A45F6F24741C",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4488DCA_D0CE_892A_41E4_A45F6F24741C.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4488DCA_D0CE_892A_41E4_A45F6F24741C_t.png"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_camera",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "duration": 3000,
 "label": "Bed 3 -1",
 "id": "photo_C4502AE7_D0CE_8B1A_41D4_F0FAA1073B9E",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4502AE7_D0CE_8B1A_41D4_F0FAA1073B9E.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4502AE7_D0CE_8B1A_41D4_F0FAA1073B9E_t.png"
},
{
 "adjacentPanoramas": [
  {
   "yaw": -19.52,
   "backwardYaw": -7.17,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_CD176440_C365_6C6B_41C1_2BD539470552",
   "distance": 1
  }
 ],
 "hfovMin": "120%",
 "hfov": 360,
 "id": "panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35",
 "thumbnailUrl": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_t.jpg",
 "label": "Foyer Room ",
 "pitch": 0,
 "partial": false,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/f/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/f/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/u/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/u/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/r/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/r/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/b/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/b/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/d/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/d/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/l/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/l/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "thumbnailUrl": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_t.jpg"
  }
 ],
 "vfov": 180,
 "cardboardMenu": "this.Menu_DD089331_C4E0_34E0_41CF_2BF7F78F3830",
 "overlays": [
  "this.overlay_D01A03E5_C37C_E435_41E8_043EFF549854"
 ]
},
{
 "duration": 5000,
 "label": "9",
 "id": "album_CC470372_C367_242F_41BF_07B69D794AED_8",
 "class": "Photo",
 "width": 3840,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_CC470372_C367_242F_41BF_07B69D794AED_8.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 2557,
 "thumbnailUrl": "media/album_CC470372_C367_242F_41BF_07B69D794AED_8_t.png"
},
{
 "adjacentPanoramas": [
  {
   "yaw": 51.28,
   "backwardYaw": -23.53,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_CD176440_C365_6C6B_41C1_2BD539470552",
   "distance": 1
  }
 ],
 "hfovMin": "120%",
 "hfov": 360,
 "id": "panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8",
 "thumbnailUrl": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_t.jpg",
 "label": "Balcony ",
 "pitch": 0,
 "partial": false,
 "class": "Panorama",
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/f/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/f/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/u/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/u/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/r/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/r/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/b/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/b/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/d/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/d/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/l/0/{row}_{column}.jpg",
      "rowCount": 6,
      "height": 3072,
      "tags": "ondemand",
      "width": 3072,
      "colCount": 6,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/l/1/{row}_{column}.jpg",
      "rowCount": 3,
      "height": 1536,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "height": 1024,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "thumbnailUrl": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_t.jpg"
  }
 ],
 "vfov": 180,
 "cardboardMenu": "this.Menu_DD089331_C4E0_34E0_41CF_2BF7F78F3830",
 "overlays": [
  "this.overlay_D7C6B5E0_C364_EC2B_41E8_3302965B68A7"
 ]
},
{
 "duration": 5000,
 "label": "11",
 "id": "album_CC470372_C367_242F_41BF_07B69D794AED_10",
 "class": "Photo",
 "width": 3840,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_CC470372_C367_242F_41BF_07B69D794AED_10.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 2557,
 "thumbnailUrl": "media/album_CC470372_C367_242F_41BF_07B69D794AED_10_t.png"
},
{
 "duration": 3000,
 "label": "Kitchen -2",
 "id": "photo_C4454C04_D0CE_8F1F_41D6_AE285DD65598",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4454C04_D0CE_8F1F_41D6_AE285DD65598.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4454C04_D0CE_8F1F_41D6_AE285DD65598_t.png"
},
{
 "duration": 3000,
 "label": "Master Bedroom 2",
 "id": "photo_C4479159_D0CF_9936_41E4_592EC93DC8E0",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4479159_D0CF_9936_41E4_592EC93DC8E0.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4479159_D0CF_9936_41E4_592EC93DC8E0_t.png"
},
{
 "items": [
  {
   "begin": "this.MapViewerMapPlayer.set('movementMode', 'free_drag_and_rotation')",
   "media": "this.map_CC2B5314_C36C_E5EB_41D6_4B872DE5D319",
   "player": "this.MapViewerMapPlayer",
   "class": "MapPlayListItem"
  }
 ],
 "id": "playList_DD1FE331_C4E0_34E0_41C1_C2F0D151964C",
 "class": "PlayList"
},
{
 "duration": 3000,
 "label": "Kitchen - 4",
 "id": "photo_C4538527_D0CE_B91A_41D5_F49AB9090CA5",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4538527_D0CE_B91A_41D5_F49AB9090CA5.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4538527_D0CE_B91A_41D5_F49AB9090CA5_t.png"
},
{
 "duration": 3000,
 "label": "Master Ensuite 4",
 "id": "photo_C44050A7_D0CE_971A_41E0_6CCBA7F8921F",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C44050A7_D0CE_971A_41E0_6CCBA7F8921F.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C44050A7_D0CE_971A_41E0_6CCBA7F8921F_t.png"
},
{
 "duration": 3000,
 "label": "Upper Living 1",
 "id": "photo_C4457194_D0CF_993E_41E7_B963211962FF",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4457194_D0CF_993E_41E7_B963211962FF.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4457194_D0CF_993E_41E7_B963211962FF_t.png"
},
{
 "duration": 3000,
 "label": "Bed 4 - 1",
 "id": "photo_C44660C8_D0CE_B716_41E8_A4484716AC37",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C44660C8_D0CE_B716_41E8_A4484716AC37.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C44660C8_D0CE_B716_41E8_A4484716AC37_t.png"
},
{
 "duration": 5000,
 "label": "3",
 "id": "album_CC470372_C367_242F_41BF_07B69D794AED_2",
 "class": "Photo",
 "width": 3840,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_CC470372_C367_242F_41BF_07B69D794AED_2.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 2557,
 "thumbnailUrl": "media/album_CC470372_C367_242F_41BF_07B69D794AED_2_t.png"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "camera_DEBE7359_C4E0_34A3_41D1_630FAC2819F6",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 123.42,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "duration": 3000,
 "label": "Bed 2 - 3",
 "id": "photo_C4B105CE_D0CE_992B_41E1_C7A6E6E0284F",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4B105CE_D0CE_992B_41E1_C7A6E6E0284F.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4B105CE_D0CE_992B_41E1_C7A6E6E0284F_t.png"
},
{
 "duration": 3000,
 "label": "Office 2",
 "id": "photo_C4AB23EE_D0CF_B8EA_41E6_BDC72E0ECB1B",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4AB23EE_D0CF_B8EA_41E6_BDC72E0ECB1B.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4AB23EE_D0CF_B8EA_41E6_BDC72E0ECB1B_t.png"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "camera_DEB1A358_C4E0_34A0_41E1_4DA5C784C5E4",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 172.83,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "duration": 3000,
 "label": "Bed 2 - 2",
 "id": "photo_C4AE90D0_D0CE_9736_41D2_96C8A97BBD11",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4AE90D0_D0CE_9736_41D2_96C8A97BBD11.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4AE90D0_D0CE_9736_41D2_96C8A97BBD11_t.png"
},
{
 "duration": 3000,
 "label": "Pantry-3",
 "id": "photo_C4A525F7_D0CF_98FA_41D0_BD087ACAB829",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C4A525F7_D0CF_98FA_41D0_BD087ACAB829.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C4A525F7_D0CF_98FA_41D0_BD087ACAB829_t.png"
},
{
 "duration": 3000,
 "label": "Master WIC",
 "id": "photo_C459CA0E_D0CF_8B2B_41E2_BE518171573D",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C459CA0E_D0CF_8B2B_41E2_BE518171573D.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C459CA0E_D0CF_8B2B_41E2_BE518171573D_t.png"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "id": "panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_camera",
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 }
},
{
 "label": "Photo Album 1",
 "id": "album_CC470372_C367_242F_41BF_07B69D794AED",
 "thumbnailUrl": "media/album_CC470372_C367_242F_41BF_07B69D794AED_t.png",
 "playList": "this.album_CC470372_C367_242F_41BF_07B69D794AED_AlbumPlayList",
 "class": "PhotoAlbum"
},
{
 "duration": 3000,
 "label": "Entryway 3",
 "id": "photo_C44A8FDA_D0CE_892A_41E3_36FA0B633BAE",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C44A8FDA_D0CE_892A_41E3_36FA0B633BAE.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C44A8FDA_D0CE_892A_41E3_36FA0B633BAE_t.png"
},
{
 "duration": 3000,
 "label": "Dining- 1",
 "id": "photo_C45F7A7D_D0CE_8BE9_41D0_D7B769D83ED2",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C45F7A7D_D0CE_8BE9_41D0_D7B769D83ED2.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C45F7A7D_D0CE_8BE9_41D0_D7B769D83ED2_t.png"
},
{
 "duration": 3000,
 "label": "Dining - 3",
 "id": "photo_C446D371_D0CF_79F9_41DA_624761815DEA",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C446D371_D0CF_79F9_41DA_624761815DEA.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C446D371_D0CF_79F9_41DA_624761815DEA_t.png"
},
{
 "items": [
  {
   "begin": "this.MapViewerMapPlayer.set('movementMode', 'free_drag_and_rotation')",
   "media": "this.map_CC2B5314_C36C_E5EB_41D6_4B872DE5D319",
   "player": "this.MapViewerMapPlayer",
   "class": "MapPlayListItem"
  }
 ],
 "id": "playList_DD1F8331_C4E0_34E0_41DE_C5C63B80781E",
 "class": "PlayList"
},
{
 "duration": 3000,
 "label": "Bed 4 - 2",
 "id": "photo_C44974DF_D0CE_BF29_41DA_BB0F6B3F7A06",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C44974DF_D0CE_BF29_41DA_BB0F6B3F7A06.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C44974DF_D0CE_BF29_41DA_BB0F6B3F7A06_t.png"
},
{
 "duration": 3000,
 "label": "Bed 2 - 1",
 "id": "photo_C473BC89_D0CE_8F16_41E9_D472742EDAFB",
 "class": "Photo",
 "width": 2560,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_C473BC89_D0CE_8F16_41E9_D472742EDAFB.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1704,
 "thumbnailUrl": "media/photo_C473BC89_D0CE_8F16_41E9_D472742EDAFB_t.png"
},
{
 "playbackBarBorderColor": "#FFFFFF",
 "minHeight": 50,
 "toolTipPaddingTop": 7,
 "id": "MainViewer",
 "left": 0,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "toolTipBorderSize": 1,
 "progressBorderRadius": 0,
 "toolTipPaddingLeft": 10,
 "toolTipPaddingRight": 10,
 "width": "100%",
 "borderRadius": 0,
 "toolTipDisplayTime": 600,
 "minWidth": 100,
 "playbackBarLeft": 0,
 "progressBackgroundColorRatios": [
  0.01
 ],
 "paddingLeft": 0,
 "toolTipBorderRadius": 3,
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "playbackBarHeadHeight": 15,
 "progressBackgroundColorDirection": "vertical",
 "progressBarBorderColor": "#0066FF",
 "progressBorderColor": "#FFFFFF",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "playbackBarBottom": 5,
 "toolTipShadowSpread": 0,
 "playbackBarHeadOpacity": 1,
 "toolTipBorderColor": "#767676",
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "class": "ViewerArea",
 "height": "100%",
 "toolTipOpacity": 0.5,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipFontSize": 13,
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 3,
 "playbackBarHeight": 10,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarRight": 0,
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 7,
 "progressBarBorderSize": 6,
 "playbackBarProgressBorderSize": 0,
 "transitionMode": "blending",
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "toolTipFontWeight": "normal",
 "shadow": false,
 "toolTipShadowColor": "#333333",
 "playbackBarBorderRadius": 0,
 "playbackBarHeadBorderRadius": 0,
 "playbackBarProgressBorderColor": "#000000",
 "playbackBarHeadBorderColor": "#000000",
 "borderSize": 0,
 "paddingRight": 0,
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipShadowOpacity": 0,
 "progressLeft": 0,
 "playbackBarBorderSize": 0,
 "propagateClick": true,
 "toolTipTextShadowOpacity": 0,
 "toolTipFontStyle": "normal",
 "toolTipFontFamily": "Georgia",
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarBackgroundOpacity": 1,
 "top": 0,
 "playbackBarHeadShadowHorizontalLength": 0,
 "displayTooltipInTouchScreens": true,
 "playbackBarHeadShadowColor": "#000000",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadow": true,
 "progressBottom": 55,
 "toolTipBackgroundColor": "#000000",
 "paddingTop": 0,
 "progressHeight": 6,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "toolTipFontColor": "#FFFFFF",
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "paddingBottom": 0,
 "vrPointerColor": "#FFFFFF",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "transitionDuration": 500,
 "progressBorderSize": 0,
 "data": {
  "name": "Main Viewer"
 }
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_EF8F8BD8_E386_8E03_41E3_4CF7CC1F4D8E",
 "backgroundOpacity": 0,
 "width": 115.05,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "children": [
  "this.Container_EF8F8BD8_E386_8E02_41E5_90850B5F0BBE"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "right": "0%",
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "verticalAlign": "top",
 "creationPolicy": "inAdvance",
 "top": "0%",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "height": 641,
 "class": "Container",
 "gap": 10,
 "paddingTop": 0,
 "layout": "absolute",
 "paddingBottom": 0,
 "visible": false,
 "data": {
  "name": "--SETTINGS"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_0DD1BF09_1744_0507_41B3_29434E440055",
 "left": 30,
 "backgroundOpacity": 0,
 "width": 573,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "children": [
  "this.Label_C2F3A281_D0CA_9B16_41C0_4C2122B7E843",
  "this.Label_81929C61_944F_1D81_41CE_892400761B48"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "verticalAlign": "top",
 "top": 15,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "height": 133,
 "class": "Container",
 "gap": 10,
 "paddingTop": 0,
 "layout": "absolute",
 "paddingBottom": 0,
 "data": {
  "name": "--STICKER"
 },
 "overflow": "visible",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_1B9AAD00_16C4_0505_41B5_6F4AE0747E48",
 "left": "0%",
 "backgroundOpacity": 0.64,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "children": [
  "this.Image_1B99DD00_16C4_0505_41B3_51F09727447A",
  "this.Container_1B99BD00_16C4_0505_41A4_A3C2452B0288",
  "this.IconButton_1B9ADD00_16C4_0505_41B4_B043CA1AA270",
  "this.Button_FA94E7B6_B287_0472_41E4_885B6E4B9BB1"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "right": "0%",
 "propagateClick": true,
 "verticalAlign": "top",
 "backgroundImageUrl": "skin/Container_1B9AAD00_16C4_0505_41B5_6F4AE0747E48.png",
 "bottom": 0,
 "contentOpaque": false,
 "height": 118,
 "scrollBarMargin": 2,
 "class": "Container",
 "gap": 10,
 "paddingTop": 0,
 "layout": "absolute",
 "paddingBottom": 0,
 "data": {
  "name": "--MENU"
 },
 "overflow": "visible",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_062AB830_1140_E215_41AF_6C9D65345420",
 "left": "0%",
 "backgroundOpacity": 0.6,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#333333",
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "children": [
  "this.Container_062A782F_1140_E20B_41AF_B3E5DE341773",
  "this.Container_062A9830_1140_E215_41A7_5F2BBE5C20E4"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "creationPolicy": "inAdvance",
 "top": "0%",
 "bottom": "0%",
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "click": "this.setComponentVisibility(this.Container_062AB830_1140_E215_41AF_6C9D65345420, false, 0, null, null, false)",
 "scrollBarMargin": 2,
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "paddingBottom": 0,
 "visible": false,
 "data": {
  "name": "--INFO photo"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_23F0F7B8_0C0A_629D_418A_F171085EFBF8",
 "left": "0%",
 "backgroundOpacity": 0.6,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "children": [
  "this.Container_23F7B7B7_0C0A_6293_4197_F931EEC6FA48",
  "this.Container_23F097B8_0C0A_629D_4176_D87C90BA32B6"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "creationPolicy": "inAdvance",
 "top": "0%",
 "bottom": "0%",
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "click": "this.setComponentVisibility(this.Container_23F0F7B8_0C0A_629D_418A_F171085EFBF8, false, 0, null, null, false)",
 "scrollBarMargin": 2,
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "paddingBottom": 0,
 "visible": false,
 "data": {
  "name": "--INFO photoalbum"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15",
 "left": "0%",
 "backgroundOpacity": 0.6,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "children": [
  "this.Container_39A197B1_0C06_62AF_419A_D15E4DDD2528"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "creationPolicy": "inAdvance",
 "top": "0%",
 "bottom": "0%",
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "click": "this.setComponentVisibility(this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15, false, 0, null, null, false)",
 "scrollBarMargin": 2,
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "paddingBottom": 0,
 "visible": false,
 "data": {
  "name": "--PANORAMA LIST"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7",
 "left": "0%",
 "backgroundOpacity": 0.6,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "children": [
  "this.Container_221C1648_0C06_E5FD_4180_8A2E8B66315E",
  "this.Container_221B3648_0C06_E5FD_4199_FCE031AE003B"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "creationPolicy": "inAdvance",
 "top": "0%",
 "bottom": "0%",
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "click": "this.setComponentVisibility(this.Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7, false, 0, null, null, false)",
 "scrollBarMargin": 2,
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "paddingBottom": 0,
 "visible": false,
 "data": {
  "name": "--LOCATION"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_2F8BB687_0D4F_6B7F_4190_9490D02FBC41",
 "left": "0%",
 "backgroundOpacity": 0.6,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "children": [
  "this.Container_2F8A6686_0D4F_6B71_4174_A02FE43588D3"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "creationPolicy": "inAdvance",
 "top": "0%",
 "bottom": "0%",
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "click": "this.setComponentVisibility(this.Container_2F8BB687_0D4F_6B7F_4190_9490D02FBC41, false, 0, null, null, false)",
 "scrollBarMargin": 2,
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "paddingBottom": 0,
 "visible": false,
 "data": {
  "name": "--FLOORPLAN"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_2820BA13_0D5D_5B97_4192_AABC38F6F169",
 "left": "0%",
 "backgroundOpacity": 0.6,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "children": [
  "this.Container_28215A13_0D5D_5B97_4198_A7CA735E9E0A"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "creationPolicy": "inAdvance",
 "top": "0%",
 "bottom": "0%",
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "click": "this.setComponentVisibility(this.Container_2820BA13_0D5D_5B97_4192_AABC38F6F169, true, 0, null, null, false)",
 "scrollBarMargin": 2,
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "paddingBottom": 0,
 "visible": false,
 "data": {
  "name": "--PHOTOALBUM + text"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E",
 "left": "0%",
 "backgroundOpacity": 0.6,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "children": [
  "this.Container_2A193C4C_0D3B_DFF0_4161_A2CD128EF536"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "creationPolicy": "inAdvance",
 "top": "0%",
 "bottom": "0%",
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "click": "this.setComponentVisibility(this.Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E, false, 0, null, null, false)",
 "scrollBarMargin": 2,
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "paddingBottom": 0,
 "visible": false,
 "data": {
  "name": "--PHOTOALBUM"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_06C41BA5_1140_A63F_41AE_B0CBD78DEFDC",
 "left": "0%",
 "backgroundOpacity": 0.6,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#04A3E1",
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "children": [
  "this.Container_06C5DBA5_1140_A63F_41AD_1D83A33F1255",
  "this.Container_06C43BA5_1140_A63F_41A1_96DC8F4CAD2F"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "creationPolicy": "inAdvance",
 "top": "0%",
 "bottom": "0%",
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "click": "this.setComponentVisibility(this.Container_06C41BA5_1140_A63F_41AE_B0CBD78DEFDC, false, 0, null, null, false)",
 "scrollBarMargin": 2,
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "paddingBottom": 0,
 "visible": false,
 "data": {
  "name": "--REALTOR"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "center",
 "id": "Image_C25A6D86_D0C5_891A_41D9_8FE63628FCCE",
 "backgroundOpacity": 0,
 "width": "6.634%",
 "scaleMode": "fit_inside",
 "right": "-6.63%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "url": "skin/Image_C25A6D86_D0C5_891A_41D9_8FE63628FCCE.png",
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "middle",
 "top": "0.11%",
 "bottom": "87.76%",
 "maxWidth": 1075,
 "click": "this.openLink('https://www.thepaperhousecollective.com', '_blank')",
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "data": {
  "name": "Image4871"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 1,
 "maxHeight": 668
},
{
 "horizontalAlign": "center",
 "id": "Image_812A570B_944F_0B81_41C4_E2E2DE932176",
 "backgroundOpacity": 0,
 "width": "10.377%",
 "scaleMode": "fit_inside",
 "right": "2.17%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "url": "skin/Image_812A570B_944F_0B81_41C4_E2E2DE932176.png",
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "middle",
 "top": "3.09%",
 "maxWidth": 1000,
 "height": "9.372%",
 "click": "this.openLink('https://www.thepaperhousecollective.com', '_blank')",
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "data": {
  "name": "Image62725"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 1,
 "maxHeight": 1000
},
{
 "transparencyActive": true,
 "horizontalAlign": "center",
 "id": "IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0",
 "backgroundOpacity": 0,
 "width": 58,
 "iconURL": "skin/IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0.png",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "verticalAlign": "middle",
 "maxWidth": 58,
 "mode": "toggle",
 "height": 58,
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "pressedIconURL": "skin/IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0_pressed.png",
 "data": {
  "name": "IconButton FULLSCREEN"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 1,
 "maxHeight": 58
},
{
 "transparencyActive": true,
 "horizontalAlign": "center",
 "id": "IconButton_EED073D3_E38A_9E06_41E1_6CCC9722545D",
 "backgroundOpacity": 0,
 "width": 58,
 "iconURL": "skin/IconButton_EED073D3_E38A_9E06_41E1_6CCC9722545D.png",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "verticalAlign": "middle",
 "maxWidth": 58,
 "mode": "toggle",
 "height": 58,
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "pressedIconURL": "skin/IconButton_EED073D3_E38A_9E06_41E1_6CCC9722545D_pressed.png",
 "visible": false,
 "data": {
  "name": "IconButton MUTE"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 1,
 "maxHeight": 58
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_CD176440_C365_6C6B_41C1_2BD539470552, this.camera_DE12C396_C4E0_3BA1_4191_6DDF3CF0D0B6); this.mainPlayList.set('selectedIndex', 1)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "hfov": 5.24,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_1_HS_0_0.png",
      "width": 171,
      "class": "ImageResourceLevel",
      "height": 171
     }
    ]
   },
   "pitch": -45.91,
   "yaw": 153.87
  }
 ],
 "useHandCursor": true,
 "rollOverDisplay": false,
 "id": "overlay_D6AF98BE_C365_6417_41E8_53216B45167F",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 5.24,
   "yaw": 153.87,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -45.91,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1686F1_C365_2C2D_41E6_051C179CE191_1_HS_0_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   }
  }
 ]
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F, this.camera_DE25038F_C4E0_3BBF_41D9_74D2297E67B8); this.mainPlayList.set('selectedIndex', 7)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "hfov": 2.87,
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_DFA46893_C4E0_35A7_41A1_D077BD0F75B5",
   "yaw": -167.44,
   "pitch": -76.81,
   "distance": 100
  }
 ],
 "useHandCursor": true,
 "rollOverDisplay": false,
 "id": "overlay_CBD72DBA_C4E0_2FE0_41E1_3E4EF72E3E43",
 "data": {
  "label": "Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 2.87,
   "yaw": -167.44,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -76.81,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_1_HS_0_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   }
  }
 ]
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_CD0840C3_C365_246D_41DF_9427AD5928C9, this.camera_DEAC4364_C4E0_3B60_41E1_AC27DEB81BE4); this.mainPlayList.set('selectedIndex', 6)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "hfov": 9.57,
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_DFA6E893_C4E0_35A7_41E8_4E3E428BC7FC",
   "yaw": 129.76,
   "pitch": -40.38,
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "rollOverDisplay": false,
 "id": "overlay_D50E2A35_C365_E415_41CD_FB73F0F13772",
 "data": {
  "label": "Arrow 02c Right-Up"
 },
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 9.57,
   "yaw": 129.76,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -40.38,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_1_HS_0_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   }
  }
 ]
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89, this.camera_DEBE7359_C4E0_34A3_41D1_630FAC2819F6); this.mainPlayList.set('selectedIndex', 4)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "hfov": 11.23,
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_DFA55893_C4E0_35A7_41B8_D9A90B1F3732",
   "yaw": -65.69,
   "pitch": -26.57,
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "rollOverDisplay": false,
 "id": "overlay_D692A2F9_C365_641D_41E1_33EF8B6837CF",
 "data": {
  "label": "Arrow 02c Left-Up"
 },
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 11.23,
   "yaw": -65.69,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -26.57,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_1_HS_1_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   }
  }
 ]
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976, this.camera_DEFD7341_C4E0_34A0_41E6_DBAF8F2FB203); this.mainPlayList.set('selectedIndex', 8)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "hfov": 6.71,
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_DFA5C893_C4E0_35A7_41CB_374189778760",
   "yaw": 86.55,
   "pitch": -57.72,
   "distance": 100
  }
 ],
 "useHandCursor": true,
 "rollOverDisplay": false,
 "id": "overlay_D65F28D3_C36B_246D_41DF_37E9781A9C2E",
 "data": {
  "label": "Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 6.71,
   "yaw": 86.55,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -57.72,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_1_HS_0_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   }
  }
 ]
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_CD0840C3_C365_246D_41DF_9427AD5928C9, this.camera_DEE78347_C4E0_34A0_41AC_974EAA8D940D); this.mainPlayList.set('selectedIndex', 6)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "hfov": 4.9,
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_DFA42893_C4E0_35A7_41DA_3B075B535A0A",
   "yaw": -75.74,
   "pitch": -71.66,
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "rollOverDisplay": false,
 "id": "overlay_D97E20B3_C36C_E42D_41E5_AAE248A69A45",
 "data": {
  "label": "Arrow 02c Left-Up"
 },
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 4.9,
   "yaw": -75.74,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -71.66,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_1_HS_1_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   }
  }
 ]
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F, this.camera_DED2B349_C4E0_34A0_41C1_8EED562042AB); this.mainPlayList.set('selectedIndex', 7)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "hfov": 5.52,
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_DFA1C893_C4E0_35A7_41D5_C69A5F9FB33A",
   "yaw": 70.99,
   "pitch": -36.48,
   "distance": 100
  }
 ],
 "useHandCursor": true,
 "rollOverDisplay": false,
 "id": "overlay_D153F3F4_C367_642B_41BC_859C5526973E",
 "data": {
  "label": "Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 5.52,
   "yaw": 70.99,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -36.48,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_1_HS_0_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   }
  }
 ]
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63, this.camera_DEC3734F_C4E0_34A0_41E1_85AC21213779); this.mainPlayList.set('selectedIndex', 5)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "hfov": 7.26,
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_DFA02893_C4E0_35A7_41E0_4877BF711598",
   "yaw": -139.55,
   "pitch": -54.7,
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "rollOverDisplay": false,
 "id": "overlay_D771311A_C37B_241F_41B2_82114CBD36CB",
 "data": {
  "label": "Arrow 02c Left-Up"
 },
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 7.26,
   "yaw": -139.55,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -54.7,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_1_HS_1_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   }
  }
 ]
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8, this.camera_DE684378_C4E0_3B61_41E4_55DB095CD1AF); this.mainPlayList.set('selectedIndex', 3)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "hfov": 3.84,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_1_HS_0_0.png",
      "width": 89,
      "class": "ImageResourceLevel",
      "height": 105
     }
    ]
   },
   "pitch": -11.37,
   "yaw": -23.53
  }
 ],
 "useHandCursor": true,
 "rollOverDisplay": false,
 "id": "overlay_D2972CEC_C37D_3C3B_41E4_EAC1B0EF9016",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 3.84,
   "yaw": -23.53,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -11.37,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_1_HS_0_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 18
     }
    ]
   }
  }
 ]
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35, this.camera_DE468381_C4E0_3BA3_41D5_A0A5C2CD1BD3); this.mainPlayList.set('selectedIndex', 0)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "hfov": 4.13,
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_DFA61893_C4E0_35A7_41E3_1AFD034146D2",
   "yaw": -7.17,
   "pitch": -19.9,
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "rollOverDisplay": false,
 "id": "overlay_D5E8AFD7_C37F_3C15_41E6_995CEEEA76D0",
 "data": {
  "label": "Arrow 02c Right-Up"
 },
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 4.13,
   "yaw": -7.17,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -19.9,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_1_HS_1_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   }
  }
 ]
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89, this.camera_DE56737F_C4E0_3B5F_4198_ABD69DCF8C97); this.mainPlayList.set('selectedIndex', 4)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "hfov": 8.86,
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_DFA65893_C4E0_35A7_41E7_6F4A265E4919",
   "yaw": -95.72,
   "pitch": -31.68,
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "rollOverDisplay": false,
 "id": "overlay_D0388F39_C37D_7C1D_41D6_4BD7309AFDF2",
 "data": {
  "label": "Arrow 02c Left-Up"
 },
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 8.86,
   "yaw": -95.72,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -31.68,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_1_HS_2_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   }
  }
 ]
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_CD1686F1_C365_2C2D_41E6_051C179CE191, this.camera_DE34A381_C4E0_3BA3_41E5_B2CEA955CB78); this.mainPlayList.set('selectedIndex', 2)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "hfov": 4.13,
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_DFA6B893_C4E0_35A7_41DA_0E923A205D38",
   "yaw": -55.56,
   "pitch": -19.83,
   "distance": 100
  }
 ],
 "useHandCursor": true,
 "rollOverDisplay": false,
 "id": "overlay_D86A2B54_C365_646B_41DD_4B71E05CD1A2",
 "data": {
  "label": "Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 4.13,
   "yaw": -55.56,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -19.83,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_1_HS_3_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   }
  }
 ]
},
{
 "transparencyActive": true,
 "horizontalAlign": "center",
 "id": "IconButton_EF7806FA_E38F_8606_41E5_5C4557EBCACB",
 "backgroundOpacity": 0,
 "width": 58,
 "iconURL": "skin/IconButton_EF7806FA_E38F_8606_41E5_5C4557EBCACB.png",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "verticalAlign": "middle",
 "maxWidth": 58,
 "mode": "push",
 "height": 58,
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_EF7806FA_E38F_8606_41E5_5C4557EBCACB_rollover.png",
 "data": {
  "name": "IconButton VR"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 1,
 "maxHeight": 58
},
{
 "transparencyActive": true,
 "horizontalAlign": "center",
 "id": "IconButton_1B9ADD00_16C4_0505_41B4_B043CA1AA270",
 "backgroundOpacity": 0,
 "width": 100,
 "right": 30,
 "iconURL": "skin/IconButton_1B9ADD00_16C4_0505_41B4_B043CA1AA270.png",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "verticalAlign": "middle",
 "bottom": 8,
 "maxWidth": 49,
 "mode": "push",
 "height": 75,
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_1B9ADD00_16C4_0505_41B4_B043CA1AA270_rollover.png",
 "pressedIconURL": "skin/IconButton_1B9ADD00_16C4_0505_41B4_B043CA1AA270_pressed.png",
 "data": {
  "name": "IconButton VR"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 1,
 "maxHeight": 37
},
{
 "transparencyActive": true,
 "horizontalAlign": "center",
 "id": "IconButton_EEEB3760_E38B_8603_41D6_FE6B11A3DA96",
 "backgroundOpacity": 0,
 "width": 58,
 "iconURL": "skin/IconButton_EEEB3760_E38B_8603_41D6_FE6B11A3DA96.png",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "verticalAlign": "middle",
 "maxWidth": 58,
 "mode": "toggle",
 "height": 58,
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "pressedIconURL": "skin/IconButton_EEEB3760_E38B_8603_41D6_FE6B11A3DA96_pressed.png",
 "data": {
  "name": "IconButton HS "
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 1,
 "maxHeight": 58
},
{
 "transparencyActive": true,
 "horizontalAlign": "center",
 "id": "IconButton_EE9FBAB2_E389_8E06_41D7_903ABEDD153A",
 "backgroundOpacity": 0,
 "width": 58,
 "iconURL": "skin/IconButton_EE9FBAB2_E389_8E06_41D7_903ABEDD153A.png",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "verticalAlign": "middle",
 "maxWidth": 58,
 "mode": "toggle",
 "height": 58,
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "pressedIconURL": "skin/IconButton_EE9FBAB2_E389_8E06_41D7_903ABEDD153A_pressed.png",
 "data": {
  "name": "IconButton GYRO"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 1,
 "maxHeight": 58
},
{
 "transparencyActive": true,
 "horizontalAlign": "center",
 "id": "IconButton_23F037B7_0C0A_6293_41A2_C1707EE666E4",
 "backgroundOpacity": 0,
 "iconURL": "skin/IconButton_23F037B7_0C0A_6293_41A2_C1707EE666E4.png",
 "width": "12%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 70,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "middle",
 "maxWidth": 150,
 "mode": "push",
 "height": "8%",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_23F037B7_0C0A_6293_41A2_C1707EE666E4_rollover.png",
 "pressedIconURL": "skin/IconButton_23F037B7_0C0A_6293_41A2_C1707EE666E4_pressed.png",
 "data": {
  "name": "IconButton >"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 70,
 "maxHeight": 150
},
{
 "transparencyActive": false,
 "horizontalAlign": "center",
 "id": "IconButton_28BF3E40_0D4B_DBF0_41A3_D5D2941E6E14",
 "backgroundOpacity": 0,
 "iconURL": "skin/IconButton_28BF3E40_0D4B_DBF0_41A3_D5D2941E6E14.png",
 "right": 10,
 "width": "14.22%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 50,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "middle",
 "top": "20%",
 "bottom": "20%",
 "maxWidth": 60,
 "mode": "push",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_28BF3E40_0D4B_DBF0_41A3_D5D2941E6E14_rollover.png",
 "pressedIconURL": "skin/IconButton_28BF3E40_0D4B_DBF0_41A3_D5D2941E6E14_pressed.png",
 "data": {
  "name": "IconButton >"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 50,
 "maxHeight": 60
},
{
 "transparencyActive": false,
 "horizontalAlign": "center",
 "id": "IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510",
 "backgroundOpacity": 0,
 "iconURL": "skin/IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510.png",
 "right": "1.77%",
 "width": "5.17%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 50,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "middle",
 "top": "45.75%",
 "maxWidth": 60,
 "mode": "push",
 "height": 58,
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510_rollover.png",
 "pressedIconURL": "skin/IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510_pressed.png",
 "data": {
  "name": "IconButton >"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 50,
 "maxHeight": 60
},
{
 "transparencyActive": true,
 "horizontalAlign": "center",
 "id": "IconButton_23F7E7B7_0C0A_6293_419F_D3D84EB3AFBD",
 "backgroundOpacity": 0,
 "iconURL": "skin/IconButton_23F7E7B7_0C0A_6293_419F_D3D84EB3AFBD.png",
 "width": "12%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 70,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "middle",
 "maxWidth": 150,
 "mode": "push",
 "height": "8%",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_23F7E7B7_0C0A_6293_419F_D3D84EB3AFBD_rollover.png",
 "pressedIconURL": "skin/IconButton_23F7E7B7_0C0A_6293_419F_D3D84EB3AFBD_pressed.png",
 "data": {
  "name": "IconButton <"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 70,
 "maxHeight": 150
},
{
 "transparencyActive": false,
 "horizontalAlign": "center",
 "id": "IconButton_2BE71718_0D55_6990_41A5_73D31D902E1D",
 "left": 10,
 "backgroundOpacity": 0,
 "iconURL": "skin/IconButton_2BE71718_0D55_6990_41A5_73D31D902E1D.png",
 "width": "14.22%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 50,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "middle",
 "top": "20%",
 "bottom": "20%",
 "maxWidth": 60,
 "mode": "push",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_2BE71718_0D55_6990_41A5_73D31D902E1D_rollover.png",
 "pressedIconURL": "skin/IconButton_2BE71718_0D55_6990_41A5_73D31D902E1D_pressed.png",
 "data": {
  "name": "IconButton <"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 50,
 "maxHeight": 60
},
{
 "transparencyActive": false,
 "horizontalAlign": "center",
 "id": "IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482",
 "left": 10,
 "backgroundOpacity": 0,
 "iconURL": "skin/IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482.png",
 "width": "14.22%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 50,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "middle",
 "top": "20%",
 "bottom": "20%",
 "maxWidth": 60,
 "mode": "push",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482_rollover.png",
 "pressedIconURL": "skin/IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482_pressed.png",
 "data": {
  "name": "IconButton <"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 50,
 "maxHeight": 60
},
{
 "playbackBarBorderColor": "#FFFFFF",
 "minHeight": 1,
 "toolTipPaddingTop": 4,
 "id": "MapViewer",
 "left": "0.47%",
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "toolTipBorderSize": 1,
 "progressBorderRadius": 0,
 "toolTipPaddingLeft": 6,
 "toolTipPaddingRight": 6,
 "width": "97.957%",
 "borderRadius": 0,
 "toolTipDisplayTime": 600,
 "minWidth": 1,
 "playbackBarLeft": 0,
 "progressBackgroundColorRatios": [
  0.01
 ],
 "paddingLeft": 0,
 "toolTipBorderRadius": 3,
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "playbackBarHeadHeight": 15,
 "progressBackgroundColorDirection": "vertical",
 "progressBarBorderColor": "#0066FF",
 "progressBorderColor": "#FFFFFF",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "playbackBarBottom": 0,
 "toolTipShadowSpread": 0,
 "playbackBarHeadOpacity": 1,
 "toolTipBorderColor": "#767676",
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "class": "ViewerArea",
 "height": "95.31%",
 "toolTipOpacity": 1,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipFontSize": 12,
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 3,
 "playbackBarHeight": 10,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarRight": 0,
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "progressBarBorderSize": 6,
 "playbackBarProgressBorderSize": 0,
 "transitionMode": "blending",
 "toolTipShadowHorizontalLength": 0,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "toolTipFontWeight": "normal",
 "toolTipShadowVerticalLength": 0,
 "shadow": false,
 "toolTipShadowColor": "#333333",
 "playbackBarBorderRadius": 0,
 "playbackBarHeadBorderRadius": 0,
 "playbackBarProgressBorderColor": "#000000",
 "playbackBarHeadBorderColor": "#000000",
 "borderSize": 0,
 "paddingRight": 0,
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipShadowOpacity": 1,
 "progressLeft": 0,
 "playbackBarBorderSize": 0,
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "toolTipFontStyle": "normal",
 "toolTipFontFamily": "Arial",
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarBackgroundOpacity": 1,
 "top": "1.84%",
 "playbackBarHeadShadowHorizontalLength": 0,
 "displayTooltipInTouchScreens": true,
 "playbackBarHeadShadowColor": "#000000",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadow": true,
 "progressBottom": 2,
 "toolTipBackgroundColor": "#F6F6F6",
 "paddingTop": 0,
 "progressHeight": 6,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "toolTipFontColor": "#606060",
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "paddingBottom": 0,
 "vrPointerColor": "#FFFFFF",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "transitionDuration": 500,
 "progressBorderSize": 0,
 "data": {
  "name": "Floor Plan"
 }
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63, this.camera_DE7BD374_C4E0_3B60_41D0_2D93989B3DA6); this.mainPlayList.set('selectedIndex', 5)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "hfov": 5.93,
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_DD1AB331_C4E0_34E0_41DE_702E7E1ED2F6",
   "yaw": -56.58,
   "pitch": -30.25,
   "distance": 100
  }
 ],
 "useHandCursor": true,
 "rollOverDisplay": false,
 "id": "overlay_D121735E_C365_2417_41D4_DF0806047F13",
 "data": {
  "label": "Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 5.93,
   "yaw": -56.58,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -30.25,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0_HS_1_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   }
  }
 ]
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 6)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "hfov": 4.17,
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_DFA72893_C4E0_35A7_41E3_F332A470DDE6",
   "yaw": -37.13,
   "pitch": -18.47,
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "rollOverDisplay": false,
 "id": "overlay_D6CE68A1_C37B_242D_41C2_92557C13F4E3",
 "data": {
  "label": "Arrow 02c Right-Up"
 },
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 4.17,
   "yaw": -37.13,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -18.47,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_1_HS_2_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   }
  }
 ]
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_CD176440_C365_6C6B_41C1_2BD539470552, this.camera_DE8B636E_C4E0_3B60_41C8_C1CD16240D32); this.mainPlayList.set('selectedIndex', 1)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "hfov": 10.11,
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_DD1DD331_C4E0_34E0_41E4_8C46D0A12E86",
   "yaw": 49.62,
   "pitch": -36.36,
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "rollOverDisplay": false,
 "id": "overlay_D1DFF728_C4E0_3CE0_41E6_09C55A472EE7",
 "data": {
  "label": "Arrow 02c Right-Up"
 },
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 10.11,
   "yaw": 49.62,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -36.36,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0_HS_3_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   }
  }
 ]
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_CD176440_C365_6C6B_41C1_2BD539470552, this.camera_DEB1A358_C4E0_34A0_41E1_4DA5C784C5E4); this.mainPlayList.set('selectedIndex', 1)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "hfov": 5.96,
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_DFA79893_C4E0_35A7_41BE_6B05E221AACC",
   "yaw": -19.52,
   "pitch": -36.29,
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "rollOverDisplay": false,
 "id": "overlay_D01A03E5_C37C_E435_41E8_043EFF549854",
 "data": {
  "label": "Arrow 02a Left"
 },
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 5.96,
   "yaw": -19.52,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -36.29,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_1_HS_0_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   }
  }
 ]
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_CD176440_C365_6C6B_41C1_2BD539470552, this.camera_DE9D2368_C4E0_3B60_41E3_32810A742B25); this.mainPlayList.set('selectedIndex', 1)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "hfov": 6.56,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_1_HS_0_0.png",
      "width": 151,
      "class": "ImageResourceLevel",
      "height": 151
     }
    ]
   },
   "pitch": -8.42,
   "yaw": 51.28
  }
 ],
 "useHandCursor": true,
 "rollOverDisplay": false,
 "id": "overlay_D7C6B5E0_C364_EC2B_41E8_3302965B68A7",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay",
 "maps": [
  {
   "hfov": 6.56,
   "yaw": 51.28,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -8.42,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_CCF9E6EF_C365_2C35_41DF_0864C6D7E8E8_1_HS_0_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   }
  }
 ]
},
{
 "items": [
  {
   "camera": {
    "duration": 5000,
    "easing": "linear",
    "initialPosition": {
     "x": "0.50",
     "zoomFactor": 1,
     "class": "PhotoCameraPosition",
     "y": "0.50"
    },
    "targetPosition": {
     "x": "0.50",
     "zoomFactor": 1.1,
     "class": "PhotoCameraPosition",
     "y": "0.69"
    },
    "scaleMode": "fit_outside",
    "class": "MovementPhotoCamera"
   },
   "media": "this.album_CC470372_C367_242F_41BF_07B69D794AED_0",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 5000,
    "easing": "linear",
    "initialPosition": {
     "x": "0.50",
     "zoomFactor": 1,
     "class": "PhotoCameraPosition",
     "y": "0.50"
    },
    "targetPosition": {
     "x": "0.52",
     "zoomFactor": 1.1,
     "class": "PhotoCameraPosition",
     "y": "0.62"
    },
    "scaleMode": "fit_outside",
    "class": "MovementPhotoCamera"
   },
   "media": "this.album_CC470372_C367_242F_41BF_07B69D794AED_1",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 5000,
    "easing": "linear",
    "initialPosition": {
     "x": "0.50",
     "zoomFactor": 1,
     "class": "PhotoCameraPosition",
     "y": "0.50"
    },
    "targetPosition": {
     "x": "0.57",
     "zoomFactor": 1.1,
     "class": "PhotoCameraPosition",
     "y": "0.25"
    },
    "scaleMode": "fit_outside",
    "class": "MovementPhotoCamera"
   },
   "media": "this.album_CC470372_C367_242F_41BF_07B69D794AED_2",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 5000,
    "easing": "linear",
    "initialPosition": {
     "x": "0.50",
     "zoomFactor": 1,
     "class": "PhotoCameraPosition",
     "y": "0.50"
    },
    "targetPosition": {
     "x": "0.42",
     "zoomFactor": 1.1,
     "class": "PhotoCameraPosition",
     "y": "0.43"
    },
    "scaleMode": "fit_outside",
    "class": "MovementPhotoCamera"
   },
   "media": "this.album_CC470372_C367_242F_41BF_07B69D794AED_3",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 5000,
    "easing": "linear",
    "initialPosition": {
     "x": "0.50",
     "zoomFactor": 1,
     "class": "PhotoCameraPosition",
     "y": "0.50"
    },
    "targetPosition": {
     "x": "0.35",
     "zoomFactor": 1.1,
     "class": "PhotoCameraPosition",
     "y": "0.25"
    },
    "scaleMode": "fit_outside",
    "class": "MovementPhotoCamera"
   },
   "media": "this.album_CC470372_C367_242F_41BF_07B69D794AED_4",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 5000,
    "easing": "linear",
    "initialPosition": {
     "x": "0.50",
     "zoomFactor": 1,
     "class": "PhotoCameraPosition",
     "y": "0.50"
    },
    "targetPosition": {
     "x": "0.53",
     "zoomFactor": 1.1,
     "class": "PhotoCameraPosition",
     "y": "0.68"
    },
    "scaleMode": "fit_outside",
    "class": "MovementPhotoCamera"
   },
   "media": "this.album_CC470372_C367_242F_41BF_07B69D794AED_5",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 5000,
    "easing": "linear",
    "initialPosition": {
     "x": "0.50",
     "zoomFactor": 1,
     "class": "PhotoCameraPosition",
     "y": "0.50"
    },
    "targetPosition": {
     "x": "0.69",
     "zoomFactor": 1.1,
     "class": "PhotoCameraPosition",
     "y": "0.72"
    },
    "scaleMode": "fit_outside",
    "class": "MovementPhotoCamera"
   },
   "media": "this.album_CC470372_C367_242F_41BF_07B69D794AED_6",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 5000,
    "easing": "linear",
    "initialPosition": {
     "x": "0.50",
     "zoomFactor": 1,
     "class": "PhotoCameraPosition",
     "y": "0.50"
    },
    "targetPosition": {
     "x": "0.47",
     "zoomFactor": 1.1,
     "class": "PhotoCameraPosition",
     "y": "0.47"
    },
    "scaleMode": "fit_outside",
    "class": "MovementPhotoCamera"
   },
   "media": "this.album_CC470372_C367_242F_41BF_07B69D794AED_7",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 5000,
    "easing": "linear",
    "initialPosition": {
     "x": "0.50",
     "zoomFactor": 1,
     "class": "PhotoCameraPosition",
     "y": "0.50"
    },
    "targetPosition": {
     "x": "0.72",
     "zoomFactor": 1.1,
     "class": "PhotoCameraPosition",
     "y": "0.42"
    },
    "scaleMode": "fit_outside",
    "class": "MovementPhotoCamera"
   },
   "media": "this.album_CC470372_C367_242F_41BF_07B69D794AED_8",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 5000,
    "easing": "linear",
    "initialPosition": {
     "x": "0.50",
     "zoomFactor": 1,
     "class": "PhotoCameraPosition",
     "y": "0.50"
    },
    "targetPosition": {
     "x": "0.71",
     "zoomFactor": 1.1,
     "class": "PhotoCameraPosition",
     "y": "0.46"
    },
    "scaleMode": "fit_outside",
    "class": "MovementPhotoCamera"
   },
   "media": "this.album_CC470372_C367_242F_41BF_07B69D794AED_9",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 5000,
    "easing": "linear",
    "initialPosition": {
     "x": "0.50",
     "zoomFactor": 1,
     "class": "PhotoCameraPosition",
     "y": "0.50"
    },
    "targetPosition": {
     "x": "0.70",
     "zoomFactor": 1.1,
     "class": "PhotoCameraPosition",
     "y": "0.42"
    },
    "scaleMode": "fit_outside",
    "class": "MovementPhotoCamera"
   },
   "media": "this.album_CC470372_C367_242F_41BF_07B69D794AED_10",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 5000,
    "easing": "linear",
    "initialPosition": {
     "x": "0.50",
     "zoomFactor": 1,
     "class": "PhotoCameraPosition",
     "y": "0.50"
    },
    "targetPosition": {
     "x": "0.27",
     "zoomFactor": 1.1,
     "class": "PhotoCameraPosition",
     "y": "0.34"
    },
    "scaleMode": "fit_outside",
    "class": "MovementPhotoCamera"
   },
   "media": "this.album_CC470372_C367_242F_41BF_07B69D794AED_11",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 5000,
    "easing": "linear",
    "initialPosition": {
     "x": "0.50",
     "zoomFactor": 1,
     "class": "PhotoCameraPosition",
     "y": "0.50"
    },
    "targetPosition": {
     "x": "0.65",
     "zoomFactor": 1.1,
     "class": "PhotoCameraPosition",
     "y": "0.53"
    },
    "scaleMode": "fit_outside",
    "class": "MovementPhotoCamera"
   },
   "media": "this.album_CC470372_C367_242F_41BF_07B69D794AED_12",
   "class": "PhotoPlayListItem"
  }
 ],
 "id": "album_CC470372_C367_242F_41BF_07B69D794AED_AlbumPlayList",
 "class": "PhotoPlayList"
},
{
 "horizontalAlign": "center",
 "scrollBarWidth": 10,
 "id": "Container_EF8F8BD8_E386_8E02_41E5_90850B5F0BBE",
 "backgroundOpacity": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "91.304%",
 "children": [
  "this.IconButton_EF7806FA_E38F_8606_41E5_5C4557EBCACB",
  "this.IconButton_EE9FBAB2_E389_8E06_41D7_903ABEDD153A",
  "this.IconButton_EED073D3_E38A_9E06_41E1_6CCC9722545D",
  "this.IconButton_EEEB3760_E38B_8603_41D6_FE6B11A3DA96",
  "this.IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0",
  "this.IconButton_EE5807F6_E3BE_860E_41E7_431DDDA54BAC",
  "this.IconButton_EED5213F_E3B9_7A7D_41D8_1B642C004521"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "right": "0%",
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "verticalAlign": "top",
 "bottom": "0%",
 "contentOpaque": false,
 "height": "85.959%",
 "scrollBarMargin": 2,
 "class": "Container",
 "gap": 3,
 "paddingTop": 0,
 "layout": "vertical",
 "paddingBottom": 0,
 "data": {
  "name": "-button set"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Bahnschrift",
 "horizontalAlign": "left",
 "id": "Label_C2F3A281_D0CA_9B16_41C0_4C2122B7E843",
 "left": "1.57%",
 "backgroundOpacity": 0,
 "width": "69.284%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "text": "CASPIAN REEF",
 "propagateClick": false,
 "verticalAlign": "middle",
 "top": "27.82%",
 "height": "22.556%",
 "fontSize": "3vmin",
 "fontColor": "#FFFFFF",
 "class": "Label",
 "paddingTop": 0,
 "fontStyle": "normal",
 "paddingBottom": 0,
 "data": {
  "name": "Label5170"
 },
 "fontWeight": "bold",
 "shadow": false,
 "minHeight": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Bahnschrift",
 "horizontalAlign": "left",
 "id": "Label_81929C61_944F_1D81_41CE_892400761B48",
 "left": "2.09%",
 "backgroundOpacity": 0,
 "width": "37.871%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "text": "Archdais Competition Top 18",
 "propagateClick": false,
 "verticalAlign": "middle",
 "bottom": "28.61%",
 "height": "22.556%",
 "fontSize": "1.7vmin",
 "fontColor": "#FFFFFF",
 "class": "Label",
 "paddingTop": 0,
 "fontStyle": "normal",
 "paddingBottom": 0,
 "data": {
  "name": "Label5170"
 },
 "fontWeight": "normal",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "center",
 "id": "Image_1B99DD00_16C4_0505_41B3_51F09727447A",
 "left": "0%",
 "backgroundOpacity": 0,
 "scaleMode": "fit_outside",
 "right": "0%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "url": "skin/Image_1B99DD00_16C4_0505_41B3_51F09727447A.png",
 "paddingLeft": 0,
 "propagateClick": true,
 "verticalAlign": "middle",
 "bottom": 53,
 "maxWidth": 3000,
 "height": 2,
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "data": {
  "name": "white line"
 },
 "shadow": false,
 "minHeight": 1,
 "maxHeight": 2
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_1B99BD00_16C4_0505_41A4_A3C2452B0288",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": 1199,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "children": [
  "this.Button_1B998D00_16C4_0505_41AD_67CAA4AAEFE0",
  "this.Button_1B999D00_16C4_0505_41AB_D0C2E7857448",
  "this.Button_1B9A6D00_16C4_0505_4197_F2108627CC98",
  "this.Button_1B9A4D00_16C4_0505_4193_E0EA69B0CBB0",
  "this.Button_1B9A5D00_16C4_0505_41B0_D18F25F377C4",
  "this.Button_1B9A3D00_16C4_0505_41B2_6830155B7D52",
  "this.Button_FBE62D4B_D1C7_892A_41DC_2AB26FA2A66D"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 30,
 "propagateClick": true,
 "verticalAlign": "middle",
 "bottom": "0%",
 "contentOpaque": false,
 "height": 51,
 "scrollBarMargin": 2,
 "class": "Container",
 "gap": 3,
 "paddingTop": 0,
 "layout": "horizontal",
 "paddingBottom": 0,
 "data": {
  "name": "-button set container"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Montserrat",
 "horizontalAlign": "center",
 "id": "Button_FA94E7B6_B287_0472_41E4_885B6E4B9BB1",
 "pressedBackgroundOpacity": 1,
 "shadowBlurRadius": 15,
 "backgroundOpacity": 0,
 "width": 112,
 "shadowColor": "#000000",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "right": "-0.12%",
 "minWidth": 1,
 "iconHeight": 32,
 "paddingLeft": 0,
 "propagateClick": true,
 "borderColor": "#000000",
 "verticalAlign": "middle",
 "bottom": "-30.51%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "mode": "push",
 "pressedBackgroundColorRatios": [
  0
 ],
 "height": 40,
 "fontSize": 12,
 "fontColor": "#FFFFFF",
 "class": "Button",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "label": "BACK TO TOUR",
 "fontStyle": "normal",
 "layout": "horizontal",
 "rollOverBackgroundOpacity": 0.8,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "gap": 5,
 "pressedBackgroundColor": [
  "#000000"
 ],
 "paddingBottom": 0,
 "iconWidth": 32,
 "iconBeforeLabel": true,
 "fontWeight": "bold",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "shadow": false,
 "cursor": "hand",
 "rollOverBackgroundColor": [
  "#04A3E1"
 ],
 "minHeight": 1,
 "data": {
  "name": "Button photoalbum"
 },
 "shadowSpread": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_062A782F_1140_E20B_41AF_B3E5DE341773",
 "left": "10%",
 "minHeight": 1,
 "backgroundOpacity": 1,
 "shadowHorizontalLength": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "shadowColor": "#000000",
 "scrollBarVisible": "rollOver",
 "children": [
  "this.Container_062A682F_1140_E20B_41B0_3071FCBF3DC9",
  "this.Container_062A082F_1140_E20A_4193_DF1A4391DC79"
 ],
 "borderRadius": 0,
 "shadowOpacity": 0.3,
 "paddingRight": 0,
 "right": "10%",
 "minWidth": 1,
 "borderSize": 0,
 "propagateClick": false,
 "paddingLeft": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "5%",
 "bottom": "5%",
 "contentOpaque": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "scrollBarMargin": 2,
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "horizontal",
 "shadowVerticalLength": 0,
 "paddingBottom": 0,
 "data": {
  "name": "Global"
 },
 "overflow": "scroll",
 "shadow": true,
 "shadowBlurRadius": 25,
 "shadowSpread": 1
},
{
 "horizontalAlign": "right",
 "scrollBarWidth": 10,
 "id": "Container_062A9830_1140_E215_41A7_5F2BBE5C20E4",
 "left": "10%",
 "backgroundOpacity": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "right": "10%",
 "children": [
  "this.IconButton_062A8830_1140_E215_419D_3439F16CCB3E"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 20,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "top",
 "top": "5%",
 "bottom": "80%",
 "contentOpaque": false,
 "scrollBarMargin": 2,
 "class": "Container",
 "gap": 10,
 "paddingTop": 20,
 "layout": "vertical",
 "paddingBottom": 0,
 "data": {
  "name": "Container X global"
 },
 "overflow": "visible",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_23F7B7B7_0C0A_6293_4197_F931EEC6FA48",
 "left": "10%",
 "minHeight": 1,
 "backgroundOpacity": 1,
 "shadowHorizontalLength": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "shadowColor": "#000000",
 "scrollBarVisible": "rollOver",
 "children": [
  "this.Container_23F797B7_0C0A_6293_41A7_EC89DBCDB93F",
  "this.Container_23F027B7_0C0A_6293_418E_075FCFAA8A19"
 ],
 "borderRadius": 0,
 "shadowOpacity": 0.3,
 "paddingRight": 0,
 "right": "10%",
 "minWidth": 1,
 "borderSize": 0,
 "propagateClick": false,
 "paddingLeft": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "5%",
 "bottom": "5%",
 "contentOpaque": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "scrollBarMargin": 2,
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "horizontal",
 "shadowVerticalLength": 0,
 "paddingBottom": 0,
 "data": {
  "name": "Global"
 },
 "overflow": "scroll",
 "shadow": true,
 "shadowBlurRadius": 25,
 "shadowSpread": 1
},
{
 "horizontalAlign": "right",
 "scrollBarWidth": 10,
 "id": "Container_23F097B8_0C0A_629D_4176_D87C90BA32B6",
 "left": "10%",
 "backgroundOpacity": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "right": "10%",
 "children": [
  "this.IconButton_23F087B8_0C0A_629D_4194_6F34C6CBE1DA"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 20,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "top",
 "top": "5%",
 "bottom": "80%",
 "contentOpaque": false,
 "scrollBarMargin": 2,
 "class": "Container",
 "gap": 10,
 "paddingTop": 20,
 "layout": "vertical",
 "paddingBottom": 0,
 "data": {
  "name": "Container X global"
 },
 "overflow": "visible",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "center",
 "scrollBarWidth": 10,
 "id": "Container_39A197B1_0C06_62AF_419A_D15E4DDD2528",
 "left": "15%",
 "minHeight": 1,
 "backgroundOpacity": 1,
 "shadowHorizontalLength": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "shadowColor": "#000000",
 "scrollBarVisible": "rollOver",
 "children": [
  "this.Container_3A67552A_0C3A_67BD_4195_ECE46CCB34EA",
  "this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0"
 ],
 "borderRadius": 0,
 "shadowOpacity": 0.3,
 "paddingRight": 0,
 "right": "15%",
 "minWidth": 1,
 "borderSize": 0,
 "propagateClick": false,
 "paddingLeft": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "7%",
 "bottom": "7%",
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarMargin": 2,
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "vertical",
 "shadowVerticalLength": 0,
 "paddingBottom": 0,
 "data": {
  "name": "Global"
 },
 "overflow": "visible",
 "shadow": true,
 "shadowBlurRadius": 25,
 "shadowSpread": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_221C1648_0C06_E5FD_4180_8A2E8B66315E",
 "left": "10%",
 "minHeight": 1,
 "backgroundOpacity": 1,
 "shadowHorizontalLength": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "shadowColor": "#000000",
 "scrollBarVisible": "rollOver",
 "children": [
  "this.Container_221C0648_0C06_E5FD_4193_12BCE1D6DD6B",
  "this.Container_221C9648_0C06_E5FD_41A1_A79DE53B3031"
 ],
 "borderRadius": 0,
 "shadowOpacity": 0.3,
 "paddingRight": 0,
 "right": "10%",
 "minWidth": 1,
 "borderSize": 0,
 "propagateClick": false,
 "paddingLeft": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "5%",
 "bottom": "5%",
 "contentOpaque": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "scrollBarMargin": 2,
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "horizontal",
 "shadowVerticalLength": 0,
 "paddingBottom": 0,
 "data": {
  "name": "Global"
 },
 "overflow": "scroll",
 "shadow": true,
 "shadowBlurRadius": 25,
 "shadowSpread": 1
},
{
 "horizontalAlign": "right",
 "scrollBarWidth": 10,
 "id": "Container_221B3648_0C06_E5FD_4199_FCE031AE003B",
 "left": "10%",
 "backgroundOpacity": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "right": "10%",
 "children": [
  "this.IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 20,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "top",
 "top": "5%",
 "bottom": "80%",
 "contentOpaque": false,
 "scrollBarMargin": 2,
 "class": "Container",
 "gap": 10,
 "paddingTop": 20,
 "layout": "vertical",
 "paddingBottom": 0,
 "data": {
  "name": "Container X global"
 },
 "overflow": "visible",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "center",
 "scrollBarWidth": 10,
 "id": "Container_2F8A6686_0D4F_6B71_4174_A02FE43588D3",
 "left": "15%",
 "minHeight": 1,
 "backgroundOpacity": 1,
 "shadowHorizontalLength": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "shadowColor": "#000000",
 "scrollBarVisible": "rollOver",
 "children": [
  "this.Container_2F8A7686_0D4F_6B71_41A9_1A894413085C",
  "this.TabPanel_8F9AA4BA_B2B9_047D_41D9_A73DDB4D9E3E"
 ],
 "borderRadius": 0,
 "shadowOpacity": 0.3,
 "paddingRight": 0,
 "right": "15%",
 "minWidth": 1,
 "borderSize": 0,
 "propagateClick": false,
 "paddingLeft": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "7%",
 "bottom": "7%",
 "contentOpaque": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "scrollBarMargin": 2,
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "vertical",
 "shadowVerticalLength": 0,
 "paddingBottom": 0,
 "data": {
  "name": "Global"
 },
 "overflow": "visible",
 "shadow": true,
 "shadowBlurRadius": 25,
 "shadowSpread": 1
},
{
 "horizontalAlign": "center",
 "scrollBarWidth": 10,
 "id": "Container_28215A13_0D5D_5B97_4198_A7CA735E9E0A",
 "left": "15%",
 "minHeight": 1,
 "backgroundOpacity": 1,
 "shadowHorizontalLength": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "shadowColor": "#000000",
 "scrollBarVisible": "rollOver",
 "children": [
  "this.Container_28214A13_0D5D_5B97_4193_B631E1496339",
  "this.Container_2B0BF61C_0D5B_2B90_4179_632488B1209E"
 ],
 "borderRadius": 0,
 "shadowOpacity": 0.3,
 "paddingRight": 0,
 "right": "15%",
 "minWidth": 1,
 "borderSize": 0,
 "propagateClick": false,
 "paddingLeft": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "7%",
 "bottom": "7%",
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarMargin": 2,
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "vertical",
 "shadowVerticalLength": 0,
 "paddingBottom": 0,
 "data": {
  "name": "Global"
 },
 "overflow": "visible",
 "shadow": true,
 "shadowBlurRadius": 25,
 "shadowSpread": 1
},
{
 "horizontalAlign": "center",
 "scrollBarWidth": 10,
 "id": "Container_2A193C4C_0D3B_DFF0_4161_A2CD128EF536",
 "left": "15%",
 "minHeight": 1,
 "backgroundOpacity": 1,
 "shadowHorizontalLength": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "shadowColor": "#000000",
 "scrollBarVisible": "rollOver",
 "children": [
  "this.Container_2A19EC4C_0D3B_DFF0_414D_37145C22C5BC"
 ],
 "borderRadius": 0,
 "shadowOpacity": 0.3,
 "paddingRight": 0,
 "right": "15%",
 "minWidth": 1,
 "borderSize": 0,
 "propagateClick": false,
 "paddingLeft": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "7%",
 "bottom": "7%",
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarMargin": 2,
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "vertical",
 "shadowVerticalLength": 0,
 "paddingBottom": 0,
 "data": {
  "name": "Global"
 },
 "overflow": "visible",
 "shadow": true,
 "shadowBlurRadius": 25,
 "shadowSpread": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_06C5DBA5_1140_A63F_41AD_1D83A33F1255",
 "left": "10%",
 "minHeight": 1,
 "backgroundOpacity": 1,
 "shadowHorizontalLength": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "shadowColor": "#000000",
 "scrollBarVisible": "rollOver",
 "children": [
  "this.Container_06C5ABA5_1140_A63F_41A9_850CF958D0DB",
  "this.Container_06C58BA5_1140_A63F_419D_EC83F94F8C54"
 ],
 "borderRadius": 0,
 "shadowOpacity": 0.3,
 "paddingRight": 0,
 "right": "10%",
 "minWidth": 1,
 "borderSize": 0,
 "propagateClick": false,
 "paddingLeft": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "5%",
 "bottom": "5%",
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarMargin": 2,
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "horizontal",
 "shadowVerticalLength": 0,
 "paddingBottom": 0,
 "data": {
  "name": "Global"
 },
 "overflow": "scroll",
 "shadow": true,
 "shadowBlurRadius": 25,
 "shadowSpread": 1
},
{
 "horizontalAlign": "right",
 "scrollBarWidth": 10,
 "id": "Container_06C43BA5_1140_A63F_41A1_96DC8F4CAD2F",
 "left": "10%",
 "backgroundOpacity": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "children": [
  "this.IconButton_06C40BA5_1140_A63F_41AC_FA560325FD81"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 20,
 "right": "10%",
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "top",
 "top": "5%",
 "bottom": "80%",
 "contentOpaque": false,
 "scrollBarMargin": 2,
 "class": "Container",
 "gap": 10,
 "paddingTop": 20,
 "layout": "vertical",
 "paddingBottom": 0,
 "data": {
  "name": "Container X global"
 },
 "overflow": "visible",
 "shadow": false,
 "minHeight": 1
},
{
 "rowCount": 6,
 "frameCount": 24,
 "class": "AnimatedImageResource",
 "colCount": 4,
 "id": "AnimatedImageResource_DFA46893_C4E0_35A7_41A1_D077BD0F75B5",
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_CA6D13D7_C4E0_1BA0_41DA_055CF846F976_1_HS_0_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "class": "AnimatedImageResource",
 "colCount": 4,
 "id": "AnimatedImageResource_DFA6E893_C4E0_35A7_41E8_4E3E428BC7FC",
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_1_HS_0_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "class": "AnimatedImageResource",
 "colCount": 4,
 "id": "AnimatedImageResource_DFA55893_C4E0_35A7_41B8_D9A90B1F3732",
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_CD12FDAA_C365_1C3F_41E0_D29085810E63_1_HS_1_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "class": "AnimatedImageResource",
 "colCount": 4,
 "id": "AnimatedImageResource_DFA5C893_C4E0_35A7_41CB_374189778760",
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_1_HS_0_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "class": "AnimatedImageResource",
 "colCount": 4,
 "id": "AnimatedImageResource_DFA42893_C4E0_35A7_41DA_3B075B535A0A",
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_CD0E9FC1_C365_3C6D_41E2_DECF6B707A4F_1_HS_1_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "class": "AnimatedImageResource",
 "colCount": 4,
 "id": "AnimatedImageResource_DFA1C893_C4E0_35A7_41D5_C69A5F9FB33A",
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_1_HS_0_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "class": "AnimatedImageResource",
 "colCount": 4,
 "id": "AnimatedImageResource_DFA02893_C4E0_35A7_41E0_4877BF711598",
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_CD0840C3_C365_246D_41DF_9427AD5928C9_1_HS_1_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "class": "AnimatedImageResource",
 "colCount": 4,
 "id": "AnimatedImageResource_DFA61893_C4E0_35A7_41E3_1AFD034146D2",
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_1_HS_1_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "class": "AnimatedImageResource",
 "colCount": 4,
 "id": "AnimatedImageResource_DFA65893_C4E0_35A7_41E7_6F4A265E4919",
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_1_HS_2_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "class": "AnimatedImageResource",
 "colCount": 4,
 "id": "AnimatedImageResource_DFA6B893_C4E0_35A7_41DA_0E923A205D38",
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_CD176440_C365_6C6B_41C1_2BD539470552_1_HS_3_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "class": "AnimatedImageResource",
 "colCount": 4,
 "id": "AnimatedImageResource_DD1AB331_C4E0_34E0_41DE_702E7E1ED2F6",
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0_HS_1_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "class": "AnimatedImageResource",
 "colCount": 4,
 "id": "AnimatedImageResource_DFA72893_C4E0_35A7_41E3_F332A470DDE6",
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_1_HS_2_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "class": "AnimatedImageResource",
 "colCount": 4,
 "id": "AnimatedImageResource_DD1DD331_C4E0_34E0_41E4_8C46D0A12E86",
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_CD1219D6_C365_2417_41DE_7A6BA7507F89_0_HS_3_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "class": "AnimatedImageResource",
 "colCount": 4,
 "id": "AnimatedImageResource_DFA79893_C4E0_35A7_41BE_6B05E221AACC",
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_CD1E8B40_C365_646B_41E5_3A9CDE2B6E35_1_HS_0_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ]
},
{
 "transparencyActive": true,
 "horizontalAlign": "center",
 "id": "IconButton_EE5807F6_E3BE_860E_41E7_431DDDA54BAC",
 "backgroundOpacity": 0,
 "width": 58,
 "iconURL": "skin/IconButton_EE5807F6_E3BE_860E_41E7_431DDDA54BAC.png",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "verticalAlign": "middle",
 "maxWidth": 58,
 "mode": "push",
 "height": 58,
 "click": "this.shareTwitter(window.location.href)",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_EE5807F6_E3BE_860E_41E7_431DDDA54BAC_rollover.png",
 "visible": false,
 "data": {
  "name": "IconButton TWITTER"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 1,
 "maxHeight": 58
},
{
 "transparencyActive": true,
 "horizontalAlign": "center",
 "id": "IconButton_EED5213F_E3B9_7A7D_41D8_1B642C004521",
 "backgroundOpacity": 0,
 "width": 58,
 "iconURL": "skin/IconButton_EED5213F_E3B9_7A7D_41D8_1B642C004521.png",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": true,
 "verticalAlign": "middle",
 "maxWidth": 58,
 "mode": "push",
 "height": 58,
 "click": "this.shareFacebook(window.location.href)",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_EED5213F_E3B9_7A7D_41D8_1B642C004521_rollover.png",
 "visible": false,
 "data": {
  "name": "IconButton FB"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 1,
 "maxHeight": 58
},
{
 "textDecoration": "none",
 "fontFamily": "Montserrat",
 "horizontalAlign": "center",
 "click": "this.setComponentVisibility(this.Container_062AB830_1140_E215_41AF_6C9D65345420, true, 0, null, null, false)",
 "id": "Button_1B998D00_16C4_0505_41AD_67CAA4AAEFE0",
 "pressedBackgroundOpacity": 1,
 "shadowBlurRadius": 15,
 "backgroundOpacity": 0,
 "width": 120,
 "shadowColor": "#000000",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "iconHeight": 0,
 "paddingLeft": 0,
 "propagateClick": true,
 "borderColor": "#000000",
 "verticalAlign": "middle",
 "backgroundColorRatios": [
  0
 ],
 "mode": "push",
 "pressedBackgroundColorRatios": [
  0
 ],
 "height": 40,
 "fontSize": 12,
 "fontColor": "#FFFFFF",
 "class": "Button",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "label": "ABOUT PROJECT",
 "fontStyle": "normal",
 "layout": "horizontal",
 "rollOverBackgroundOpacity": 0.8,
 "backgroundColor": [
  "#000000"
 ],
 "gap": 5,
 "pressedBackgroundColor": [
  "#000000"
 ],
 "rollOverShadow": false,
 "paddingBottom": 0,
 "iconWidth": 0,
 "iconBeforeLabel": true,
 "fontWeight": "bold",
 "rollOverBackgroundColorRatios": [
  0.01
 ],
 "shadow": false,
 "cursor": "hand",
 "rollOverBackgroundColor": [
  "#04A3E1"
 ],
 "minHeight": 1,
 "data": {
  "name": "Button house info"
 },
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Montserrat",
 "horizontalAlign": "center",
 "click": "this.setComponentVisibility(this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15, true, 0, null, null, false)",
 "id": "Button_1B999D00_16C4_0505_41AB_D0C2E7857448",
 "pressedBackgroundOpacity": 1,
 "shadowBlurRadius": 15,
 "backgroundOpacity": 0,
 "width": 130,
 "shadowColor": "#000000",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "iconHeight": 32,
 "paddingLeft": 0,
 "propagateClick": true,
 "borderColor": "#000000",
 "verticalAlign": "middle",
 "backgroundColorRatios": [
  0,
  1
 ],
 "mode": "push",
 "pressedBackgroundColorRatios": [
  0
 ],
 "height": 40,
 "fontSize": 12,
 "fontColor": "#FFFFFF",
 "class": "Button",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "label": "PANORAMA LIST",
 "fontStyle": "normal",
 "layout": "horizontal",
 "rollOverBackgroundOpacity": 0.8,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "gap": 5,
 "pressedBackgroundColor": [
  "#000000"
 ],
 "paddingBottom": 0,
 "iconWidth": 32,
 "iconBeforeLabel": true,
 "fontWeight": "bold",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "shadow": false,
 "cursor": "hand",
 "rollOverBackgroundColor": [
  "#04A3E1"
 ],
 "minHeight": 1,
 "data": {
  "name": "Button panorama list"
 },
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Montserrat",
 "horizontalAlign": "center",
 "click": "this.openLink('https://drive.google.com/drive/folders/1mP-kicpK8NupZckwOcd9tW3UoqsgzBmq?usp=sharing', '_blank')",
 "id": "Button_1B9A6D00_16C4_0505_4197_F2108627CC98",
 "pressedBackgroundOpacity": 1,
 "shadowBlurRadius": 15,
 "backgroundOpacity": 0,
 "width": 90,
 "shadowColor": "#000000",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "iconHeight": 32,
 "paddingLeft": 0,
 "propagateClick": true,
 "borderColor": "#000000",
 "verticalAlign": "middle",
 "backgroundColorRatios": [
  0,
  1
 ],
 "mode": "push",
 "pressedBackgroundColorRatios": [
  0
 ],
 "height": 40,
 "fontSize": 12,
 "fontColor": "#FFFFFF",
 "class": "Button",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "label": "DOCUMENT",
 "fontStyle": "normal",
 "layout": "horizontal",
 "rollOverBackgroundOpacity": 0.8,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "gap": 5,
 "pressedBackgroundColor": [
  "#000000"
 ],
 "paddingBottom": 0,
 "iconWidth": 32,
 "visible": false,
 "iconBeforeLabel": true,
 "fontWeight": "bold",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "shadow": false,
 "cursor": "hand",
 "rollOverBackgroundColor": [
  "#04A3E1"
 ],
 "minHeight": 1,
 "data": {
  "name": "Button location"
 },
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Montserrat",
 "horizontalAlign": "center",
 "click": "this.setComponentVisibility(this.Container_2F8BB687_0D4F_6B7F_4190_9490D02FBC41, true, 0, null, null, false)",
 "id": "Button_1B9A4D00_16C4_0505_4193_E0EA69B0CBB0",
 "pressedBackgroundOpacity": 1,
 "shadowBlurRadius": 15,
 "backgroundOpacity": 0,
 "width": 103,
 "shadowColor": "#000000",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "iconHeight": 32,
 "paddingLeft": 0,
 "propagateClick": true,
 "borderColor": "#000000",
 "verticalAlign": "middle",
 "backgroundColorRatios": [
  0,
  1
 ],
 "mode": "push",
 "pressedBackgroundColorRatios": [
  0
 ],
 "height": 40,
 "fontSize": 12,
 "fontColor": "#FFFFFF",
 "class": "Button",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "label": "FLOORPLAN",
 "fontStyle": "normal",
 "layout": "horizontal",
 "rollOverBackgroundOpacity": 0.8,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "gap": 5,
 "pressedBackgroundColor": [
  "#000000"
 ],
 "paddingBottom": 0,
 "iconWidth": 32,
 "iconBeforeLabel": true,
 "fontWeight": "bold",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "shadow": false,
 "cursor": "hand",
 "rollOverBackgroundColor": [
  "#04A3E1"
 ],
 "minHeight": 1,
 "data": {
  "name": "Button floorplan"
 },
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Montserrat",
 "horizontalAlign": "center",
 "click": "this.mainPlayList.set('selectedIndex', 9)",
 "id": "Button_1B9A5D00_16C4_0505_41B0_D18F25F377C4",
 "pressedBackgroundOpacity": 1,
 "shadowBlurRadius": 15,
 "backgroundOpacity": 0,
 "width": 112,
 "shadowColor": "#000000",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "iconHeight": 32,
 "paddingLeft": 0,
 "propagateClick": true,
 "borderColor": "#000000",
 "verticalAlign": "middle",
 "backgroundColorRatios": [
  0,
  1
 ],
 "mode": "push",
 "pressedBackgroundColorRatios": [
  0
 ],
 "height": 40,
 "fontSize": 12,
 "fontColor": "#FFFFFF",
 "class": "Button",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "label": "RENDERS",
 "fontStyle": "normal",
 "layout": "horizontal",
 "rollOverBackgroundOpacity": 0.8,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "gap": 5,
 "pressedBackgroundColor": [
  "#000000"
 ],
 "paddingBottom": 0,
 "iconWidth": 32,
 "iconBeforeLabel": true,
 "fontWeight": "bold",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "shadow": false,
 "cursor": "hand",
 "rollOverBackgroundColor": [
  "#04A3E1"
 ],
 "minHeight": 1,
 "data": {
  "name": "Button photoalbum"
 },
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Montserrat",
 "horizontalAlign": "center",
 "click": "this.mainPlayList.set('selectedIndex', 0)",
 "id": "Button_1B9A3D00_16C4_0505_41B2_6830155B7D52",
 "pressedBackgroundOpacity": 1,
 "shadowBlurRadius": 15,
 "backgroundOpacity": 0,
 "width": 107,
 "shadowColor": "#000000",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "iconHeight": 32,
 "paddingLeft": 0,
 "propagateClick": true,
 "borderColor": "#000000",
 "verticalAlign": "middle",
 "backgroundColorRatios": [
  0,
  1
 ],
 "mode": "push",
 "pressedBackgroundColorRatios": [
  0
 ],
 "height": 40,
 "fontSize": 12,
 "fontColor": "#FFFFFF",
 "class": "Button",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "label": "BACK TO TOUR",
 "fontStyle": "normal",
 "layout": "horizontal",
 "rollOverBackgroundOpacity": 0.8,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "gap": 5,
 "pressedBackgroundColor": [
  "#000000"
 ],
 "paddingBottom": 0,
 "iconWidth": 32,
 "iconBeforeLabel": true,
 "fontWeight": "bold",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "shadow": false,
 "cursor": "hand",
 "rollOverBackgroundColor": [
  "#04A3E1"
 ],
 "minHeight": 1,
 "data": {
  "name": "Button realtor"
 },
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Montserrat",
 "horizontalAlign": "center",
 "click": "this.openLink('https://www.thepaperhousecollective.com/blank-2', '_blank')",
 "id": "Button_FBE62D4B_D1C7_892A_41DC_2AB26FA2A66D",
 "pressedBackgroundOpacity": 1,
 "shadowBlurRadius": 15,
 "backgroundOpacity": 0,
 "width": 107,
 "shadowColor": "#000000",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "iconHeight": 32,
 "paddingLeft": 0,
 "propagateClick": true,
 "borderColor": "#000000",
 "verticalAlign": "middle",
 "backgroundColorRatios": [
  0,
  1
 ],
 "mode": "push",
 "pressedBackgroundColorRatios": [
  0
 ],
 "height": 40,
 "fontSize": 12,
 "fontColor": "#FFFFFF",
 "class": "Button",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "label": "CONTACT",
 "fontStyle": "normal",
 "layout": "horizontal",
 "rollOverBackgroundOpacity": 0.8,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "gap": 5,
 "pressedBackgroundColor": [
  "#000000"
 ],
 "paddingBottom": 0,
 "iconWidth": 32,
 "iconBeforeLabel": true,
 "fontWeight": "bold",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "shadow": false,
 "cursor": "hand",
 "rollOverBackgroundColor": [
  "#04A3E1"
 ],
 "minHeight": 1,
 "data": {
  "name": "Button realtor"
 },
 "shadowSpread": 1
},
{
 "horizontalAlign": "center",
 "scrollBarWidth": 10,
 "id": "Container_062A682F_1140_E20B_41B0_3071FCBF3DC9",
 "backgroundOpacity": 1,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "85%",
 "children": [
  "this.Image_062A182F_1140_E20B_41B0_9CB8FFD6AA5A"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "verticalAlign": "middle",
 "backgroundColor": [
  "#000000"
 ],
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "height": "100%",
 "paddingBottom": 0,
 "data": {
  "name": "-left"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_062A082F_1140_E20A_4193_DF1A4391DC79",
 "backgroundOpacity": 1,
 "scrollBarOpacity": 0.51,
 "scrollBarColor": "#0069A3",
 "scrollBarVisible": "rollOver",
 "width": "50%",
 "children": [
  "this.Container_062A3830_1140_E215_4195_1698933FE51C",
  "this.Container_062A2830_1140_E215_41AA_EB25B7BD381C",
  "this.Container_062AE830_1140_E215_4180_196ED689F4BD"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 50,
 "minWidth": 460,
 "paddingLeft": 50,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 20,
 "gap": 0,
 "layout": "vertical",
 "height": "100%",
 "paddingBottom": 20,
 "data": {
  "name": "-right"
 },
 "overflow": "visible",
 "shadow": false,
 "minHeight": 1
},
{
 "transparencyActive": false,
 "horizontalAlign": "center",
 "id": "IconButton_062A8830_1140_E215_419D_3439F16CCB3E",
 "backgroundOpacity": 0,
 "iconURL": "skin/IconButton_062A8830_1140_E215_419D_3439F16CCB3E.jpg",
 "width": "25%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 50,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "middle",
 "maxWidth": 60,
 "mode": "push",
 "height": "75%",
 "click": "this.setComponentVisibility(this.Container_062AB830_1140_E215_41AF_6C9D65345420, false, 0, null, null, false)",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_062A8830_1140_E215_419D_3439F16CCB3E_rollover.jpg",
 "pressedIconURL": "skin/IconButton_062A8830_1140_E215_419D_3439F16CCB3E_pressed.jpg",
 "data": {
  "name": "X"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 50,
 "maxHeight": 60
},
{
 "horizontalAlign": "center",
 "scrollBarWidth": 10,
 "id": "Container_23F797B7_0C0A_6293_41A7_EC89DBCDB93F",
 "backgroundOpacity": 1,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "85%",
 "children": [
  "this.ViewerAreaLabeled_23F787B7_0C0A_6293_419A_B4B58B92DAFC",
  "this.Container_23F7F7B7_0C0A_6293_4195_D6240EBAFDC0"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "verticalAlign": "middle",
 "backgroundColor": [
  "#000000"
 ],
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "height": "100%",
 "paddingBottom": 0,
 "data": {
  "name": "-left"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_23F027B7_0C0A_6293_418E_075FCFAA8A19",
 "backgroundOpacity": 1,
 "scrollBarOpacity": 0.51,
 "scrollBarColor": "#0069A3",
 "scrollBarVisible": "rollOver",
 "width": "50%",
 "children": [
  "this.Container_23F017B8_0C0A_629D_41A5_DE420F5F9331",
  "this.Container_23F007B8_0C0A_629D_41A3_034CF0D91203",
  "this.Container_23F047B8_0C0A_629D_415D_F05EF8619564"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 50,
 "minWidth": 460,
 "paddingLeft": 50,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 20,
 "gap": 0,
 "layout": "vertical",
 "height": "100%",
 "paddingBottom": 20,
 "data": {
  "name": "-right"
 },
 "overflow": "visible",
 "shadow": false,
 "minHeight": 1
},
{
 "transparencyActive": false,
 "horizontalAlign": "center",
 "id": "IconButton_23F087B8_0C0A_629D_4194_6F34C6CBE1DA",
 "backgroundOpacity": 0,
 "iconURL": "skin/IconButton_23F087B8_0C0A_629D_4194_6F34C6CBE1DA.jpg",
 "width": "25%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 50,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "middle",
 "maxWidth": 60,
 "mode": "push",
 "height": "75%",
 "click": "this.setComponentVisibility(this.Container_23F0F7B8_0C0A_629D_418A_F171085EFBF8, false, 0, null, null, false)",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_23F087B8_0C0A_629D_4194_6F34C6CBE1DA_rollover.jpg",
 "pressedIconURL": "skin/IconButton_23F087B8_0C0A_629D_4194_6F34C6CBE1DA_pressed.jpg",
 "data": {
  "name": "X"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 50,
 "maxHeight": 60
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_3A67552A_0C3A_67BD_4195_ECE46CCB34EA",
 "backgroundOpacity": 0.3,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "children": [
  "this.HTMLText_3918BF37_0C06_E393_41A1_17CF0ADBAB12",
  "this.IconButton_38922473_0C06_2593_4199_C585853A1AB3"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "height": 140,
 "paddingBottom": 0,
 "data": {
  "name": "header"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "itemThumbnailWidth": 220,
 "id": "ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0",
 "itemLabelFontStyle": "normal",
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#333333",
 "itemMode": "normal",
 "scrollBarVisible": "rollOver",
 "itemLabelHorizontalAlign": "center",
 "borderRadius": 5,
 "itemMaxWidth": 1000,
 "itemThumbnailOpacity": 1,
 "minWidth": 1,
 "width": "100%",
 "paddingLeft": 70,
 "rollOverItemThumbnailShadowColor": "#04A3E1",
 "itemLabelFontFamily": "Montserrat",
 "itemMaxHeight": 1000,
 "itemPaddingRight": 3,
 "selectedItemThumbnailShadowBlurRadius": 16,
 "backgroundColorRatios": [
  0
 ],
 "verticalAlign": "middle",
 "backgroundColor": [
  "#000000"
 ],
 "itemPaddingLeft": 3,
 "selectedItemLabelFontColor": "#04A3E1",
 "class": "ThumbnailGrid",
 "itemBorderRadius": 0,
 "itemBackgroundOpacity": 0,
 "itemHorizontalAlign": "center",
 "itemLabelPosition": "bottom",
 "itemOpacity": 1,
 "height": "100%",
 "rollOverItemThumbnailShadowBlurRadius": 0,
 "itemThumbnailBorderRadius": 0,
 "itemBackgroundColor": [],
 "itemPaddingTop": 3,
 "itemBackgroundColorRatios": [],
 "horizontalAlign": "center",
 "shadow": false,
 "itemWidth": 220,
 "backgroundOpacity": 0.05,
 "selectedItemThumbnailShadow": true,
 "rollOverItemThumbnailShadowVerticalLength": 0,
 "itemMinHeight": 50,
 "borderSize": 0,
 "paddingRight": 70,
 "selectedItemThumbnailShadowHorizontalLength": 0,
 "itemLabelTextDecoration": "none",
 "selectedItemLabelFontWeight": "bold",
 "itemLabelFontWeight": "normal",
 "propagateClick": false,
 "rollOverItemLabelFontColor": "#04A3E1",
 "rollOverItemThumbnailShadow": true,
 "selectedItemThumbnailShadowVerticalLength": 0,
 "playList": "this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist",
 "scrollBarMargin": 2,
 "itemLabelFontSize": 14,
 "itemVerticalAlign": "top",
 "itemMinWidth": 50,
 "itemThumbnailScaleMode": "fit_outside",
 "itemLabelFontColor": "#666666",
 "backgroundColorDirection": "vertical",
 "itemThumbnailHeight": 125,
 "itemHeight": 156,
 "paddingTop": 10,
 "gap": 26,
 "itemBackgroundColorDirection": "vertical",
 "itemThumbnailShadow": false,
 "paddingBottom": 70,
 "itemPaddingBottom": 3,
 "itemLabelGap": 7,
 "data": {
  "name": "ThumbnailList"
 },
 "scrollBarWidth": 10,
 "rollOverItemThumbnailShadowHorizontalLength": 8,
 "minHeight": 1
},
{
 "horizontalAlign": "center",
 "scrollBarWidth": 10,
 "id": "Container_221C0648_0C06_E5FD_4193_12BCE1D6DD6B",
 "backgroundOpacity": 1,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "85%",
 "children": [
  "this.Image_88E9DEF9_B279_05FF_41E5_83952AF6D19E"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "verticalAlign": "middle",
 "backgroundColor": [
  "#000000"
 ],
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "height": "100%",
 "paddingBottom": 0,
 "data": {
  "name": "-left"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_221C9648_0C06_E5FD_41A1_A79DE53B3031",
 "backgroundOpacity": 1,
 "scrollBarOpacity": 0.51,
 "scrollBarColor": "#0069A3",
 "scrollBarVisible": "rollOver",
 "width": "15%",
 "children": [
  "this.Container_221C8648_0C06_E5FD_41A0_8247B2B7DEB0",
  "this.Container_221B7648_0C06_E5FD_418B_12E57BBFD8EC",
  "this.Container_221B4648_0C06_E5FD_4194_30EDC4E7D1B6"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 50,
 "minWidth": 400,
 "paddingLeft": 50,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 20,
 "gap": 0,
 "layout": "vertical",
 "height": "100%",
 "paddingBottom": 20,
 "data": {
  "name": "-right"
 },
 "overflow": "visible",
 "shadow": false,
 "minHeight": 1
},
{
 "transparencyActive": false,
 "horizontalAlign": "center",
 "id": "IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF",
 "backgroundOpacity": 0,
 "iconURL": "skin/IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF.jpg",
 "width": "25%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 50,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "middle",
 "maxWidth": 60,
 "mode": "push",
 "height": "75%",
 "click": "this.setComponentVisibility(this.Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7, false, 0, null, null, false)",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF_rollover.jpg",
 "pressedIconURL": "skin/IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF_pressed.jpg",
 "data": {
  "name": "X"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 50,
 "maxHeight": 60
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_2F8A7686_0D4F_6B71_41A9_1A894413085C",
 "backgroundOpacity": 0.3,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "children": [
  "this.HTMLText_2F8A4686_0D4F_6B71_4183_10C1696E2923",
  "this.IconButton_2F8A5686_0D4F_6B71_41A1_13CF877A165E"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "height": 140,
 "paddingBottom": 0,
 "data": {
  "name": "header"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "shadow": false,
 "tabsFontWeight": "normal",
 "tabsBackgroundColorRatios": [
  0,
  0.55,
  0.99,
  1
 ],
 "id": "TabPanel_8F9AA4BA_B2B9_047D_41D9_A73DDB4D9E3E",
 "tabsRollOverFontWeight": "bold",
 "tabsFontFamily": "Bahnschrift",
 "backgroundOpacity": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "selectedTabFontColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "97.019%",
 "selectedTabBackgroundColorRatios": [
  0,
  0.05,
  0.29,
  0.37,
  0.64,
  1,
  1
 ],
 "borderRadius": 5,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "pagePaddingBottom": 0,
 "tabsTextDecoration": "none",
 "paddingLeft": 0,
 "tabsFontStyle": "normal",
 "tabsFontSize": 12,
 "propagateClick": true,
 "tabsSize": 32,
 "pagePaddingRight": 0,
 "pages": [
  {
   "horizontalAlign": "left",
   "scrollBarWidth": 10,
   "backgroundOpacity": 1,
   "scrollBarOpacity": 0.5,
   "scrollBarColor": "#000000",
   "scrollBarVisible": "rollOver",
   "width": "100%",
   "children": [
    "this.MapViewer"
   ],
   "borderRadius": 0,
   "borderSize": 0,
   "paddingRight": 0,
   "minWidth": 20,
   "paddingLeft": 0,
   "propagateClick": false,
   "backgroundColorRatios": [
    0
   ],
   "scrollBarMargin": 2,
   "contentOpaque": false,
   "verticalAlign": "top",
   "backgroundColor": [
    "#FFFFFF"
   ],
   "label": "Plans",
   "class": "TabPanelPage",
   "backgroundColorDirection": "vertical",
   "paddingTop": 0,
   "gap": 10,
   "layout": "absolute",
   "height": "100%",
   "paddingBottom": 0,
   "data": {
    "name": "groundfloor"
   },
   "overflow": "scroll",
   "shadow": false,
   "minHeight": 20
  }
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "tabsBackgroundOpacity": 1,
 "selectedTabBackgroundColor": [
  "#000000",
  "#000000",
  "#000000",
  "#000000",
  "#000000",
  "#000000",
  "#FFFFFF"
 ],
 "pagePaddingTop": 0,
 "tabsAlign": "normal",
 "tabsRollOverFontColor": "#000000",
 "tabsRollOverBackgroundColorRatios": [
  1
 ],
 "class": "TabPanel",
 "tabsPosition": "top",
 "tabsRollOverBackgroundColor": [
  "#FFFFFF"
 ],
 "paddingTop": 0,
 "tabsBackgroundColor": [
  "#333333",
  "#333333",
  "#333333",
  "#333333"
 ],
 "height": "80.639%",
 "selectedTabBackgroundOpacity": 0,
 "paddingBottom": 0,
 "data": {
  "name": "TabPanel942"
 },
 "overflow": "visible",
 "scrollBarWidth": 10,
 "pagePaddingLeft": 0,
 "selectedTabFontWeight": "bold",
 "minHeight": 1,
 "tabsFontColor": "#FFFFFF",
 "tabsRollOverBackgroundOpacity": 0.78
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_28214A13_0D5D_5B97_4193_B631E1496339",
 "backgroundOpacity": 0.3,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "children": [
  "this.HTMLText_28217A13_0D5D_5B97_419A_F894ECABEB04",
  "this.IconButton_28216A13_0D5D_5B97_41A9_2CAB10DB6CA3"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "height": 140,
 "paddingBottom": 0,
 "data": {
  "name": "header"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_2B0BF61C_0D5B_2B90_4179_632488B1209E",
 "backgroundOpacity": 0.3,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "children": [
  "this.ViewerAreaLabeled_281D2361_0D5F_E9B0_41A1_A1F237F85FD7",
  "this.IconButton_2BE71718_0D55_6990_41A5_73D31D902E1D",
  "this.IconButton_28BF3E40_0D4B_DBF0_41A3_D5D2941E6E14"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "height": "100%",
 "paddingBottom": 0,
 "data": {
  "name": "Container photo"
 },
 "overflow": "visible",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_2A19EC4C_0D3B_DFF0_414D_37145C22C5BC",
 "backgroundOpacity": 0.3,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "children": [
  "this.ViewerAreaLabeled_2A198C4C_0D3B_DFF0_419F_C9A785406D9C",
  "this.IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482",
  "this.IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1",
  "this.IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "height": "100%",
 "paddingBottom": 0,
 "data": {
  "name": "Container photo"
 },
 "overflow": "visible",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "center",
 "scrollBarWidth": 10,
 "id": "Container_06C5ABA5_1140_A63F_41A9_850CF958D0DB",
 "backgroundOpacity": 1,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "55%",
 "children": [
  "this.Image_06C5BBA5_1140_A63F_41A7_E6D01D4CC397"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "verticalAlign": "middle",
 "backgroundColor": [
  "#000000"
 ],
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "absolute",
 "height": "100%",
 "paddingBottom": 0,
 "data": {
  "name": "-left"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_06C58BA5_1140_A63F_419D_EC83F94F8C54",
 "backgroundOpacity": 1,
 "scrollBarOpacity": 0.51,
 "scrollBarColor": "#0069A3",
 "scrollBarVisible": "rollOver",
 "width": "45%",
 "children": [
  "this.Container_06C59BA5_1140_A63F_41B1_4B41E3B7D98D",
  "this.Container_06C46BA5_1140_A63F_4151_B5A20B4EA86A",
  "this.Container_06C42BA5_1140_A63F_4195_037A0687532F"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 60,
 "minWidth": 460,
 "paddingLeft": 60,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 20,
 "gap": 0,
 "layout": "vertical",
 "height": "100%",
 "paddingBottom": 20,
 "data": {
  "name": "-right"
 },
 "overflow": "visible",
 "shadow": false,
 "minHeight": 1
},
{
 "transparencyActive": false,
 "horizontalAlign": "center",
 "id": "IconButton_06C40BA5_1140_A63F_41AC_FA560325FD81",
 "backgroundOpacity": 0,
 "iconURL": "skin/IconButton_06C40BA5_1140_A63F_41AC_FA560325FD81.jpg",
 "width": "25%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 50,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "middle",
 "maxWidth": 60,
 "mode": "push",
 "height": "75%",
 "click": "this.setComponentVisibility(this.Container_06C41BA5_1140_A63F_41AE_B0CBD78DEFDC, false, 0, null, null, false)",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_06C40BA5_1140_A63F_41AC_FA560325FD81_rollover.jpg",
 "pressedIconURL": "skin/IconButton_06C40BA5_1140_A63F_41AC_FA560325FD81_pressed.jpg",
 "data": {
  "name": "X"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 50,
 "maxHeight": 60
},
{
 "horizontalAlign": "center",
 "id": "Image_062A182F_1140_E20B_41B0_9CB8FFD6AA5A",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": "100%",
 "scaleMode": "fit_outside",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "url": "skin/Image_062A182F_1140_E20B_41B0_9CB8FFD6AA5A.png",
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "middle",
 "top": "0%",
 "maxWidth": 2000,
 "height": "100%",
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "data": {
  "name": "Image"
 },
 "shadow": false,
 "minHeight": 1,
 "maxHeight": 1000
},
{
 "horizontalAlign": "right",
 "scrollBarWidth": 10,
 "id": "Container_062A3830_1140_E215_4195_1698933FE51C",
 "backgroundOpacity": 0.3,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 20,
 "gap": 0,
 "layout": "horizontal",
 "height": 60,
 "paddingBottom": 0,
 "data": {
  "name": "Container space"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 0
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_062A2830_1140_E215_41AA_EB25B7BD381C",
 "backgroundOpacity": 0.3,
 "scrollBarOpacity": 0.79,
 "scrollBarColor": "#E73B2C",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "children": [
  "this.HTMLText_062AD830_1140_E215_41B0_321699661E7F"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 100,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "vertical",
 "height": "100%",
 "paddingBottom": 30,
 "data": {
  "name": "Container text"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 520
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_062AE830_1140_E215_4180_196ED689F4BD",
 "backgroundOpacity": 0.3,
 "width": 370,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "horizontal",
 "height": 40,
 "paddingBottom": 0,
 "data": {
  "name": "Container space"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "playbackBarBorderColor": "#FFFFFF",
 "minHeight": 1,
 "toolTipPaddingRight": 6,
 "toolTipBorderSize": 1,
 "id": "ViewerAreaLabeled_23F787B7_0C0A_6293_419A_B4B58B92DAFC",
 "left": 0,
 "toolTipPaddingTop": 4,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "progressBorderRadius": 0,
 "right": 0,
 "borderRadius": 0,
 "toolTipDisplayTime": 600,
 "toolTipPaddingLeft": 6,
 "minWidth": 1,
 "playbackBarLeft": 0,
 "progressBackgroundColorRatios": [
  0.01
 ],
 "paddingLeft": 0,
 "toolTipBorderRadius": 3,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "playbackBarHeadHeight": 15,
 "progressBackgroundColorDirection": "vertical",
 "playbackBarHeadShadowBlurRadius": 3,
 "progressBarBorderColor": "#0066FF",
 "progressBorderColor": "#FFFFFF",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "playbackBarBottom": 0,
 "toolTipShadowSpread": 0,
 "playbackBarHeadOpacity": 1,
 "toolTipBorderColor": "#767676",
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "class": "ViewerArea",
 "toolTipOpacity": 1,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipFontSize": 12,
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 3,
 "playbackBarHeight": 10,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarRight": 0,
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "progressBarBorderSize": 6,
 "playbackBarProgressBorderSize": 0,
 "transitionMode": "blending",
 "toolTipShadowHorizontalLength": 0,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "toolTipFontWeight": "normal",
 "toolTipShadowVerticalLength": 0,
 "shadow": false,
 "toolTipShadowColor": "#333333",
 "playbackBarBorderRadius": 0,
 "playbackBarHeadBorderRadius": 0,
 "playbackBarProgressBorderColor": "#000000",
 "playbackBarHeadBorderColor": "#000000",
 "borderSize": 0,
 "paddingRight": 0,
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipShadowOpacity": 1,
 "progressLeft": 0,
 "playbackBarBorderSize": 0,
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "toolTipFontStyle": "normal",
 "toolTipFontFamily": "Arial",
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarBackgroundOpacity": 1,
 "top": 0,
 "playbackBarHeadShadowHorizontalLength": 0,
 "bottom": 0,
 "playbackBarHeadShadowColor": "#000000",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "displayTooltipInTouchScreens": true,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadow": true,
 "progressBottom": 2,
 "toolTipBackgroundColor": "#F6F6F6",
 "paddingTop": 0,
 "progressHeight": 6,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "toolTipFontColor": "#606060",
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "paddingBottom": 0,
 "vrPointerColor": "#FFFFFF",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "transitionDuration": 500,
 "progressBorderSize": 0,
 "data": {
  "name": "Viewer info 1"
 }
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_23F7F7B7_0C0A_6293_4195_D6240EBAFDC0",
 "left": "0%",
 "backgroundOpacity": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "children": [
  "this.IconButton_23F7E7B7_0C0A_6293_419F_D3D84EB3AFBD",
  "this.Container_23F7D7B7_0C0A_6293_4195_312C9CAEABE4",
  "this.IconButton_23F037B7_0C0A_6293_41A2_C1707EE666E4"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "middle",
 "top": "0%",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "height": "100%",
 "class": "Container",
 "gap": 10,
 "paddingTop": 0,
 "layout": "horizontal",
 "paddingBottom": 0,
 "data": {
  "name": "Container arrows"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "horizontalAlign": "right",
 "scrollBarWidth": 10,
 "id": "Container_23F017B8_0C0A_629D_41A5_DE420F5F9331",
 "backgroundOpacity": 0.3,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 20,
 "gap": 0,
 "layout": "horizontal",
 "height": 60,
 "paddingBottom": 0,
 "data": {
  "name": "Container space"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 0
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_23F007B8_0C0A_629D_41A3_034CF0D91203",
 "backgroundOpacity": 0.3,
 "scrollBarOpacity": 0.79,
 "scrollBarColor": "#E73B2C",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "children": [
  "this.HTMLText_23F067B8_0C0A_629D_41A9_1A1C797BB055",
  "this.Button_23F057B8_0C0A_629D_41A2_CD6BDCDB0145"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 100,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "vertical",
 "height": "100%",
 "paddingBottom": 30,
 "data": {
  "name": "Container text"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 520
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_23F047B8_0C0A_629D_415D_F05EF8619564",
 "backgroundOpacity": 0.3,
 "width": 370,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "horizontal",
 "height": 40,
 "paddingBottom": 0,
 "data": {
  "name": "Container space"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "scrollBarWidth": 10,
 "id": "HTMLText_3918BF37_0C06_E393_41A1_17CF0ADBAB12",
 "left": "0%",
 "backgroundOpacity": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "77.115%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 80,
 "propagateClick": false,
 "top": "0%",
 "scrollBarMargin": 2,
 "height": "100%",
 "class": "HTMLText",
 "paddingTop": 0,
 "paddingBottom": 0,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:4.3vh;font-family:'Bebas Neue Bold';\">___</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:4.3vh;font-family:'Bebas Neue Bold';\">Panorama list:</SPAN></SPAN></DIV></div>",
 "data": {
  "name": "HTMLText54192"
 },
 "shadow": false,
 "minHeight": 100
},
{
 "transparencyActive": false,
 "horizontalAlign": "right",
 "id": "IconButton_38922473_0C06_2593_4199_C585853A1AB3",
 "backgroundOpacity": 0,
 "iconURL": "skin/IconButton_38922473_0C06_2593_4199_C585853A1AB3.jpg",
 "right": 20,
 "width": "100%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 50,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "top",
 "top": 20,
 "maxWidth": 60,
 "mode": "push",
 "height": "36.14%",
 "click": "this.setComponentVisibility(this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15, false, 0, null, null, false)",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_38922473_0C06_2593_4199_C585853A1AB3_rollover.jpg",
 "pressedIconURL": "skin/IconButton_38922473_0C06_2593_4199_C585853A1AB3_pressed.jpg",
 "data": {
  "name": "IconButton X"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 50,
 "maxHeight": 60
},
{
 "horizontalAlign": "center",
 "id": "Image_88E9DEF9_B279_05FF_41E5_83952AF6D19E",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": "100%",
 "scaleMode": "fit_inside",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "url": "skin/Image_88E9DEF9_B279_05FF_41E5_83952AF6D19E.png",
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "middle",
 "bottom": "11.4%",
 "maxWidth": 943,
 "height": "74.877%",
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "data": {
  "name": "Image89507"
 },
 "shadow": false,
 "minHeight": 1,
 "maxHeight": 611
},
{
 "horizontalAlign": "right",
 "scrollBarWidth": 10,
 "id": "Container_221C8648_0C06_E5FD_41A0_8247B2B7DEB0",
 "backgroundOpacity": 0.3,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 20,
 "gap": 0,
 "layout": "horizontal",
 "height": 60,
 "paddingBottom": 0,
 "data": {
  "name": "Container space"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 0
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_221B7648_0C06_E5FD_418B_12E57BBFD8EC",
 "backgroundOpacity": 0.3,
 "scrollBarOpacity": 0.79,
 "scrollBarColor": "#E73B2C",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "children": [
  "this.HTMLText_221B6648_0C06_E5FD_41A0_77851DC2C548",
  "this.Button_221B5648_0C06_E5FD_4198_40C786948FF0"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 100,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "vertical",
 "height": "100%",
 "paddingBottom": 30,
 "data": {
  "name": "Container text"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 520
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_221B4648_0C06_E5FD_4194_30EDC4E7D1B6",
 "backgroundOpacity": 0.3,
 "width": 370,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "horizontal",
 "height": 40,
 "paddingBottom": 0,
 "data": {
  "name": "Container space"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "scrollBarWidth": 10,
 "id": "HTMLText_2F8A4686_0D4F_6B71_4183_10C1696E2923",
 "left": "0%",
 "backgroundOpacity": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "77.115%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 80,
 "propagateClick": false,
 "top": "0%",
 "scrollBarMargin": 2,
 "height": "100%",
 "class": "HTMLText",
 "paddingTop": 0,
 "paddingBottom": 0,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:4.3vh;font-family:'Bebas Neue Bold';\">___</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#333333;font-size:4.3vh;font-family:'Bebas Neue Bold';\">FLOORPLAN:</SPAN></SPAN></DIV></div>",
 "data": {
  "name": "HTMLText54192"
 },
 "shadow": false,
 "minHeight": 100
},
{
 "transparencyActive": false,
 "horizontalAlign": "right",
 "id": "IconButton_2F8A5686_0D4F_6B71_41A1_13CF877A165E",
 "backgroundOpacity": 0,
 "iconURL": "skin/IconButton_2F8A5686_0D4F_6B71_41A1_13CF877A165E.jpg",
 "right": 20,
 "width": "100%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 50,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "top",
 "top": 20,
 "maxWidth": 60,
 "mode": "push",
 "height": "36.14%",
 "click": "this.setComponentVisibility(this.Container_2F8BB687_0D4F_6B7F_4190_9490D02FBC41, false, 0, null, null, false)",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_2F8A5686_0D4F_6B71_41A1_13CF877A165E_rollover.jpg",
 "pressedIconURL": "skin/IconButton_2F8A5686_0D4F_6B71_41A1_13CF877A165E_pressed.jpg",
 "data": {
  "name": "IconButton X"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 50,
 "maxHeight": 60
},
{
 "scrollBarWidth": 10,
 "id": "HTMLText_28217A13_0D5D_5B97_419A_F894ECABEB04",
 "left": "0%",
 "backgroundOpacity": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "77.115%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 80,
 "propagateClick": false,
 "top": "0%",
 "scrollBarMargin": 2,
 "height": "100%",
 "class": "HTMLText",
 "paddingTop": 0,
 "paddingBottom": 0,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#04a3e1;font-size:4.3vh;font-family:'Bebas Neue Bold';\">___</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:4.3vh;font-family:'Bebas Neue Bold';\">PHOTOALBUM:</SPAN></SPAN></DIV></div>",
 "data": {
  "name": "HTMLText54192"
 },
 "shadow": false,
 "minHeight": 100
},
{
 "transparencyActive": false,
 "horizontalAlign": "right",
 "id": "IconButton_28216A13_0D5D_5B97_41A9_2CAB10DB6CA3",
 "backgroundOpacity": 0,
 "iconURL": "skin/IconButton_28216A13_0D5D_5B97_41A9_2CAB10DB6CA3.jpg",
 "right": 20,
 "width": "100%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 50,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "top",
 "top": 20,
 "maxWidth": 60,
 "mode": "push",
 "height": "36.14%",
 "click": "this.setComponentVisibility(this.Container_2820BA13_0D5D_5B97_4192_AABC38F6F169, false, 0, null, null, false)",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_28216A13_0D5D_5B97_41A9_2CAB10DB6CA3_rollover.jpg",
 "pressedIconURL": "skin/IconButton_28216A13_0D5D_5B97_41A9_2CAB10DB6CA3_pressed.jpg",
 "data": {
  "name": "IconButton X"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 50,
 "maxHeight": 60
},
{
 "playbackBarBorderColor": "#FFFFFF",
 "minHeight": 1,
 "toolTipPaddingTop": 4,
 "id": "ViewerAreaLabeled_281D2361_0D5F_E9B0_41A1_A1F237F85FD7",
 "left": "0%",
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "toolTipBorderSize": 1,
 "progressBorderRadius": 0,
 "toolTipPaddingLeft": 6,
 "toolTipPaddingRight": 6,
 "width": "100%",
 "borderRadius": 0,
 "toolTipDisplayTime": 600,
 "minWidth": 1,
 "playbackBarLeft": 0,
 "progressBackgroundColorRatios": [
  0.01
 ],
 "paddingLeft": 0,
 "toolTipBorderRadius": 3,
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "playbackBarHeadHeight": 15,
 "progressBackgroundColorDirection": "vertical",
 "progressBarBorderColor": "#0066FF",
 "progressBorderColor": "#FFFFFF",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "playbackBarBottom": 0,
 "toolTipShadowSpread": 0,
 "playbackBarHeadOpacity": 1,
 "toolTipBorderColor": "#767676",
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "class": "ViewerArea",
 "height": "100%",
 "toolTipOpacity": 1,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipFontSize": 12,
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 3,
 "playbackBarHeight": 10,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarRight": 0,
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "progressBarBorderSize": 6,
 "playbackBarProgressBorderSize": 0,
 "transitionMode": "blending",
 "toolTipShadowHorizontalLength": 0,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "toolTipFontWeight": "normal",
 "toolTipShadowVerticalLength": 0,
 "shadow": false,
 "toolTipShadowColor": "#333333",
 "playbackBarBorderRadius": 0,
 "playbackBarHeadBorderRadius": 0,
 "playbackBarProgressBorderColor": "#000000",
 "playbackBarHeadBorderColor": "#000000",
 "borderSize": 0,
 "paddingRight": 0,
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipShadowOpacity": 1,
 "progressLeft": 0,
 "playbackBarBorderSize": 0,
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "toolTipFontStyle": "normal",
 "toolTipFontFamily": "Arial",
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarBackgroundOpacity": 1,
 "top": "0%",
 "playbackBarHeadShadowHorizontalLength": 0,
 "displayTooltipInTouchScreens": true,
 "playbackBarHeadShadowColor": "#000000",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadow": true,
 "progressBottom": 2,
 "toolTipBackgroundColor": "#F6F6F6",
 "paddingTop": 0,
 "progressHeight": 6,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "toolTipFontColor": "#606060",
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "paddingBottom": 0,
 "vrPointerColor": "#FFFFFF",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "transitionDuration": 500,
 "progressBorderSize": 0,
 "data": {
  "name": "Viewer photoalbum + text 1"
 }
},
{
 "playbackBarBorderColor": "#FFFFFF",
 "minHeight": 1,
 "toolTipPaddingTop": 4,
 "id": "ViewerAreaLabeled_2A198C4C_0D3B_DFF0_419F_C9A785406D9C",
 "left": "0%",
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "toolTipBorderSize": 1,
 "progressBorderRadius": 0,
 "toolTipPaddingLeft": 6,
 "toolTipPaddingRight": 6,
 "width": "100%",
 "borderRadius": 0,
 "toolTipDisplayTime": 600,
 "minWidth": 1,
 "playbackBarLeft": 0,
 "progressBackgroundColorRatios": [
  0.01
 ],
 "paddingLeft": 0,
 "toolTipBorderRadius": 3,
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "playbackBarHeadHeight": 15,
 "progressBackgroundColorDirection": "vertical",
 "progressBarBorderColor": "#0066FF",
 "progressBorderColor": "#FFFFFF",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "playbackBarBottom": 0,
 "toolTipShadowSpread": 0,
 "playbackBarHeadOpacity": 1,
 "toolTipBorderColor": "#767676",
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "class": "ViewerArea",
 "height": "100%",
 "toolTipOpacity": 1,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipFontSize": 12,
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 3,
 "playbackBarHeight": 10,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarRight": 0,
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "progressBarBorderSize": 6,
 "playbackBarProgressBorderSize": 0,
 "transitionMode": "blending",
 "toolTipShadowHorizontalLength": 0,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "toolTipFontWeight": "normal",
 "toolTipShadowVerticalLength": 0,
 "shadow": false,
 "toolTipShadowColor": "#333333",
 "playbackBarBorderRadius": 0,
 "playbackBarHeadBorderRadius": 0,
 "playbackBarProgressBorderColor": "#000000",
 "playbackBarHeadBorderColor": "#000000",
 "borderSize": 0,
 "paddingRight": 0,
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipShadowOpacity": 1,
 "progressLeft": 0,
 "playbackBarBorderSize": 0,
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "toolTipFontStyle": "normal",
 "toolTipFontFamily": "Arial",
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarBackgroundOpacity": 1,
 "top": "0%",
 "playbackBarHeadShadowHorizontalLength": 0,
 "displayTooltipInTouchScreens": true,
 "playbackBarHeadShadowColor": "#000000",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadow": true,
 "progressBottom": 2,
 "toolTipBackgroundColor": "#F6F6F6",
 "paddingTop": 0,
 "progressHeight": 6,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "toolTipFontColor": "#606060",
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "paddingBottom": 0,
 "vrPointerColor": "#FFFFFF",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "transitionDuration": 500,
 "progressBorderSize": 0,
 "data": {
  "name": "Viewer photoalbum 1"
 }
},
{
 "transparencyActive": false,
 "horizontalAlign": "right",
 "id": "IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1",
 "backgroundOpacity": 0,
 "iconURL": "skin/IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1.jpg",
 "right": 20,
 "width": "10%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 50,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "top",
 "top": 20,
 "maxWidth": 60,
 "mode": "push",
 "height": "10%",
 "click": "this.setComponentVisibility(this.Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E, false, 0, null, null, false)",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1_rollover.jpg",
 "pressedIconURL": "skin/IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1_pressed.jpg",
 "data": {
  "name": "IconButton X"
 },
 "shadow": false,
 "cursor": "hand",
 "minHeight": 50,
 "maxHeight": 60
},
{
 "horizontalAlign": "center",
 "id": "Image_06C5BBA5_1140_A63F_41A7_E6D01D4CC397",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": "100%",
 "scaleMode": "fit_outside",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "url": "skin/Image_06C5BBA5_1140_A63F_41A7_E6D01D4CC397.jpg",
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "bottom",
 "top": "0%",
 "maxWidth": 2000,
 "height": "100%",
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "data": {
  "name": "Image"
 },
 "shadow": false,
 "minHeight": 1,
 "maxHeight": 1000
},
{
 "horizontalAlign": "right",
 "scrollBarWidth": 10,
 "id": "Container_06C59BA5_1140_A63F_41B1_4B41E3B7D98D",
 "backgroundOpacity": 0.3,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 20,
 "gap": 0,
 "layout": "horizontal",
 "height": 60,
 "paddingBottom": 0,
 "data": {
  "name": "Container space"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 0
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_06C46BA5_1140_A63F_4151_B5A20B4EA86A",
 "backgroundOpacity": 0.3,
 "scrollBarOpacity": 0.79,
 "scrollBarColor": "#E73B2C",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "children": [
  "this.HTMLText_0B42C466_11C0_623D_4193_9FAB57A5AC33",
  "this.Container_0D9BF47A_11C0_E215_41A4_A63C8527FF9C"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 100,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "vertical",
 "height": "100%",
 "paddingBottom": 30,
 "data": {
  "name": "Container text"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 520
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_06C42BA5_1140_A63F_4195_037A0687532F",
 "backgroundOpacity": 0.3,
 "width": 370,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "horizontal",
 "height": 40,
 "paddingBottom": 0,
 "data": {
  "name": "Container space"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "shadow": false,
 "id": "HTMLText_062AD830_1140_E215_41B0_321699661E7F",
 "backgroundOpacity": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#333333",
 "scrollBarVisible": "rollOver",
 "width": "99.742%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 10,
 "minWidth": 1,
 "paddingLeft": 10,
 "propagateClick": false,
 "scrollBarMargin": 2,
 "height": "100%",
 "class": "HTMLText",
 "paddingTop": 0,
 "paddingBottom": 20,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:7.83vh;font-family:'Bebas Neue Bold';\">___</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#333333;font-size:6.73vh;font-family:'Bebas Neue Bold';\">caspian</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#333333;font-size:6.73vh;font-family:'Bebas Neue Bold';\">reef</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:3.42vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#990000;font-size:1.98vh;font-family:'Bebas Neue Bold';\">project type : </SPAN><SPAN STYLE=\"color:#333333;font-size:1.98vh;font-family:'Bebas Neue Bold';\">Competition Interior Design ( Top 18)</SPAN><SPAN STYLE=\"color:#990000;font-size:1.98vh;font-family:'Bebas Neue Bold';\"><BR/>Year : </SPAN><SPAN STYLE=\"color:#333333;font-size:1.98vh;font-family:'Bebas Neue Bold';\">2024</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.98vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p><p STYLE=\"margin:0; line-height:0.22vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.32vh;font-family:'Hind';\">We\u2019re excited to share that this project made it to the Top 18 in the competition organized by Archdais and Finish Inch, a recognition we\u2019re truly honored by, considering the incredible talent across the country. This particular project, nestled by Juhu Beach, Mumbai, was designed for an actor seeking a serene escape from the bustling city. Inspired by the calming ocean, we incorporated tranquil blue hues and copper accents, with smooth curves to create a sense of flow and elegance throughout the space.</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.32vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.32vh;font-family:'Hind';\">From a spacious living room perfect for hosting, to a cozy home office and private studio, and a luxurious master bedroom complete with a spa-like bathroom, every corner is designed to meet the actor\u2019s lifestyle needs. The goal was to blend functionality with beauty, offering a tranquil yet sophisticated retreat. We\u2019ve dubbed it Oceanic Elegance\u2014a space where the peaceful rhythm of the ocean meets refined living.</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:0.22vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p><p STYLE=\"margin:0; line-height:0.22vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p><p STYLE=\"margin:0; line-height:0.22vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p><p STYLE=\"margin:0; line-height:1.32vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p></div>",
 "data": {
  "name": "HTMLText"
 },
 "scrollBarWidth": 10,
 "minHeight": 1
},
{
 "shadow": false,
 "horizontalAlign": "left",
 "id": "Container_23F7D7B7_0C0A_6293_4195_312C9CAEABE4",
 "backgroundOpacity": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "80%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "top",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "height": "30%",
 "class": "Container",
 "gap": 10,
 "paddingTop": 0,
 "layout": "absolute",
 "paddingBottom": 0,
 "data": {
  "name": "Container separator"
 },
 "overflow": "scroll",
 "scrollBarWidth": 10,
 "minHeight": 1
},
{
 "shadow": false,
 "id": "HTMLText_23F067B8_0C0A_629D_41A9_1A1C797BB055",
 "backgroundOpacity": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#04A3E1",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 10,
 "minWidth": 1,
 "paddingLeft": 10,
 "propagateClick": false,
 "scrollBarMargin": 2,
 "height": "100%",
 "class": "HTMLText",
 "paddingTop": 0,
 "paddingBottom": 20,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#04a3e1;font-size:7.83vh;font-family:'Bebas Neue Bold';\">___</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:6.73vh;font-family:'Bebas Neue Bold';\">Lorem ipsum</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:6.73vh;font-family:'Bebas Neue Bold';\">dolor sit amet</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:3.42vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#04a3e1;font-size:3.42vh;font-family:'Bebas Neue Bold';\">consectetur adipiscing elit. Morbi bibendum pharetra lorem, accumsan san nulla.</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:0.22vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:0.22vh;\">Mauris aliquet neque quis libero consequat vestibulum. Donec lacinia consequat dolor viverra sagittis. Praesent consequat porttitor risus, eu condimentum nunc. Proin et velit ac sapien luctus efficitur egestas ac augue. Nunc dictum, augue eget eleifend interdum, quam libero imperdiet lectus, vel scelerisque turpis lectus vel ligula. Duis a porta sem. Maecenas sollicitudin nunc id risus fringilla, a pharetra orci iaculis. Aliquam turpis ligula, tincidunt sit amet consequat ac, imperdiet non dolor.</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:0.22vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:0.22vh;\">Integer gravida dui quis euismod placerat. Maecenas quis accumsan ipsum. Aliquam gravida velit at dolor mollis, quis luctus mauris vulputate. Proin condimentum id nunc sed sollicitudin.</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:2.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:2.65vh;font-family:'Bebas Neue Bold';\"><B>Donec feugiat:</B></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:0.22vh;\"> \u2022 Nisl nec mi sollicitudin facilisis </SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:0.22vh;\"> \u2022 Nam sed faucibus est.</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:0.22vh;\"> \u2022 Ut eget lorem sed leo.</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:0.22vh;\"> \u2022 Sollicitudin tempor sit amet non urna. </SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:0.22vh;\"> \u2022 Aliquam feugiat mauris sit amet.</SPAN></SPAN></DIV></div>",
 "data": {
  "name": "HTMLText"
 },
 "scrollBarWidth": 10,
 "minHeight": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Bebas Neue Bold",
 "horizontalAlign": "center",
 "height": "9%",
 "id": "Button_23F057B8_0C0A_629D_41A2_CD6BDCDB0145",
 "pressedBackgroundOpacity": 1,
 "shadowBlurRadius": 6,
 "backgroundOpacity": 0.7,
 "width": "46%",
 "shadowColor": "#000000",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "iconHeight": 32,
 "paddingLeft": 0,
 "propagateClick": false,
 "borderColor": "#000000",
 "backgroundColorRatios": [
  0
 ],
 "verticalAlign": "middle",
 "mode": "push",
 "pressedBackgroundColorRatios": [
  0
 ],
 "backgroundColor": [
  "#04A3E1"
 ],
 "fontSize": "3vh",
 "fontColor": "#FFFFFF",
 "class": "Button",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "label": "lorem ipsum",
 "fontStyle": "normal",
 "layout": "horizontal",
 "rollOverBackgroundOpacity": 1,
 "iconBeforeLabel": true,
 "gap": 5,
 "pressedBackgroundColor": [
  "#000000"
 ],
 "paddingBottom": 0,
 "iconWidth": 32,
 "data": {
  "name": "Button"
 },
 "fontWeight": "normal",
 "shadow": false,
 "cursor": "hand",
 "minHeight": 1,
 "shadowSpread": 1
},
{
 "shadow": false,
 "id": "HTMLText_221B6648_0C06_E5FD_41A0_77851DC2C548",
 "backgroundOpacity": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 10,
 "minWidth": 1,
 "paddingLeft": 10,
 "propagateClick": false,
 "scrollBarMargin": 2,
 "height": "100%",
 "class": "HTMLText",
 "paddingTop": 0,
 "paddingBottom": 20,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:7.83vh;font-family:'Bebas Neue Bold';\">___</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:6.73vh;font-family:'Bebas Neue Bold';\">location</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:0.99vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#333333;font-size:3.42vh;font-family:'Bebas Neue Bold';\">9 hastula way, 7441 sunset beach, cape town,</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#333333;font-size:3.42vh;font-family:'Bebas Neue Bold';\">south africa</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:4.3vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:0.22vh;\">Nestled on the stunning Sunset Beach, our property has been completely renovated from top to bottom, with every element carefully curated and personally selected to reflect both comfort and sophistication.</SPAN></SPAN></DIV></div>",
 "data": {
  "name": "HTMLText"
 },
 "scrollBarWidth": 10,
 "minHeight": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Bebas Neue Bold",
 "horizontalAlign": "center",
 "id": "Button_221B5648_0C06_E5FD_4198_40C786948FF0",
 "pressedBackgroundOpacity": 1,
 "shadowBlurRadius": 6,
 "backgroundOpacity": 0.7,
 "width": 207,
 "shadowColor": "#000000",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "iconHeight": 32,
 "paddingLeft": 0,
 "propagateClick": false,
 "borderColor": "#000000",
 "backgroundColorRatios": [
  0
 ],
 "verticalAlign": "middle",
 "backgroundColor": [
  "#04A3E1"
 ],
 "mode": "push",
 "pressedBackgroundColorRatios": [
  0
 ],
 "fontSize": 34,
 "fontColor": "#FFFFFF",
 "class": "Button",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "label": "lorem ipsum",
 "fontStyle": "normal",
 "layout": "horizontal",
 "rollOverBackgroundOpacity": 1,
 "height": 59,
 "gap": 5,
 "pressedBackgroundColor": [
  "#000000"
 ],
 "paddingBottom": 0,
 "iconWidth": 32,
 "visible": false,
 "iconBeforeLabel": true,
 "fontWeight": "normal",
 "shadow": false,
 "cursor": "hand",
 "minHeight": 1,
 "data": {
  "name": "Button"
 },
 "shadowSpread": 1
},
{
 "shadow": false,
 "id": "HTMLText_0B42C466_11C0_623D_4193_9FAB57A5AC33",
 "backgroundOpacity": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#04A3E1",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "scrollBarMargin": 2,
 "height": "45%",
 "class": "HTMLText",
 "paddingTop": 0,
 "paddingBottom": 10,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#04a3e1;font-size:7.83vh;font-family:'Bebas Neue Bold';\">___</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:5.18vh;font-family:'Bebas Neue Bold';\">real estate agent</SPAN></SPAN></DIV></div>",
 "data": {
  "name": "HTMLText18899"
 },
 "scrollBarWidth": 10,
 "minHeight": 1
},
{
 "horizontalAlign": "left",
 "scrollBarWidth": 10,
 "id": "Container_0D9BF47A_11C0_E215_41A4_A63C8527FF9C",
 "backgroundOpacity": 0.3,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "children": [
  "this.Image_0B48D65D_11C0_6E0F_41A2_4D6F373BABA0",
  "this.HTMLText_0B4B0DC1_11C0_6277_41A4_201A5BB3F7AE"
 ],
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "paddingLeft": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "verticalAlign": "top",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "class": "Container",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "layout": "horizontal",
 "height": "80%",
 "paddingBottom": 0,
 "data": {
  "name": "- content"
 },
 "overflow": "scroll",
 "shadow": false,
 "minHeight": 1
},
{
 "id": "Image_0B48D65D_11C0_6E0F_41A2_4D6F373BABA0",
 "backgroundOpacity": 0,
 "width": "25%",
 "scaleMode": "fit_inside",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 0,
 "minWidth": 1,
 "url": "skin/Image_0B48D65D_11C0_6E0F_41A2_4D6F373BABA0.jpg",
 "paddingLeft": 0,
 "propagateClick": false,
 "verticalAlign": "top",
 "maxWidth": 200,
 "height": "100%",
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "data": {
  "name": "agent photo"
 },
 "shadow": false,
 "minHeight": 1,
 "maxHeight": 200,
 "horizontalAlign": "left"
},
{
 "shadow": false,
 "id": "HTMLText_0B4B0DC1_11C0_6277_41A4_201A5BB3F7AE",
 "backgroundOpacity": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#04A3E1",
 "scrollBarVisible": "rollOver",
 "width": "75%",
 "borderRadius": 0,
 "borderSize": 0,
 "paddingRight": 10,
 "minWidth": 1,
 "paddingLeft": 10,
 "propagateClick": false,
 "scrollBarMargin": 2,
 "height": "100%",
 "class": "HTMLText",
 "paddingTop": 0,
 "paddingBottom": 10,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#04a3e1;font-size:3.42vh;font-family:'Bebas Neue Bold';\">john doe</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.1vh;font-family:'Bebas Neue Bold';\">licensed real estate salesperson</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:0.99vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#999999;font-size:0.99vh;font-family:'Bebas Neue Bold';\">Tlf.: +11 111 111 111</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#999999;font-size:0.99vh;font-family:'Bebas Neue Bold';\">jhondoe@realestate.com</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#999999;font-size:0.99vh;font-family:'Bebas Neue Bold';\">www.loremipsum.com</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:0.22vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p><p STYLE=\"margin:0; line-height:0.22vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p><p STYLE=\"margin:0; line-height:0.22vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.11vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:0.22vh;\">Mauris aliquet neque quis libero consequat vestibulum. Donec lacinia consequat dolor viverra sagittis. Praesent consequat porttitor risus, eu condimentum nunc. Proin et velit ac sapien luctus efficitur egestas ac augue. Nunc dictum, augue eget eleifend interdum, quam libero imperdiet lectus, vel scelerisque turpis lectus vel ligula. Duis a porta sem. Maecenas sollicitudin nunc id risus fringilla, a pharetra orci iaculis. Aliquam turpis ligula, tincidunt sit amet consequat ac, imperdiet non dolor.</SPAN></SPAN></DIV></div>",
 "data": {
  "name": "HTMLText19460"
 },
 "scrollBarWidth": 10,
 "minHeight": 1
}],
 "minHeight": 20
};

    
    function HistoryData(playList) {
        this.playList = playList;
        this.list = [];
        this.pointer = -1;
    }

    HistoryData.prototype.add = function(index){
        if(this.pointer < this.list.length && this.list[this.pointer] == index) {
            return;
        }
        ++this.pointer;
        this.list.splice(this.pointer, this.list.length - this.pointer, index);
    };

    HistoryData.prototype.back = function(){
        if(!this.canBack()) return;
        this.playList.set('selectedIndex', this.list[--this.pointer]);
    };

    HistoryData.prototype.forward = function(){
        if(!this.canForward()) return;
        this.playList.set('selectedIndex', this.list[++this.pointer]);
    };

    HistoryData.prototype.canBack = function(){
        return this.pointer > 0;
    };

    HistoryData.prototype.canForward = function(){
        return this.pointer >= 0 && this.pointer < this.list.length-1;
    };
    //

    if(script.data == undefined)
        script.data = {};
    script.data["history"] = {};    //playListID -> HistoryData

    TDV.PlayerAPI.defineScript(script);
})();
