Unicode true
!include "MUI2.nsh"
!include "LogicLib.nsh"
Name "My English"
OutFile "${OUTPUT}"
InstallDir "$LOCALAPPDATA\My English"
InstallDirRegKey HKCU "Software\MyEnglish" "InstallDir"
RequestExecutionLevel user
SetCompressor /SOLID lzma
Icon "icon.ico"
UninstallIcon "icon.ico"
VIProductVersion "0.4.0.0"
VIAddVersionKey "ProductName" "My English"
VIAddVersionKey "FileDescription" "Instalador My English"
VIAddVersionKey "FileVersion" "0.4.0"
VIAddVersionKey "CompanyName" "MrClement"
!define MUI_ABORTWARNING
!define MUI_ICON "icon.ico"
!define MUI_UNICON "icon.ico"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Spanish"

Function .onInit
  ReadRegStr $0 HKCU "Software\MyEnglish" "InstallDir"
  ${If} $0 == ""
    IfFileExists "D:\*.*" 0 +2
    StrCpy $INSTDIR "D:\My English"
  ${EndIf}
FunctionEnd

Section "My English" SEC_APP
  SetShellVarContext current
  SetOutPath "$INSTDIR"
  File /r "${PAYLOAD}\*.*"
  File /oname=MyEnglish.ico "icon.ico"
  CreateDirectory "$SMPROGRAMS\My English"
  CreateShortCut "$SMPROGRAMS\My English\My English.lnk" "$INSTDIR\My English.exe" "" "$INSTDIR\MyEnglish.ico"
  CreateShortCut "$DESKTOP\My English.lnk" "$INSTDIR\My English.exe" "" "$INSTDIR\MyEnglish.ico"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  WriteRegStr HKCU "Software\MyEnglish" "InstallDir" "$INSTDIR"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MyEnglish" "DisplayName" "My English"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MyEnglish" "DisplayVersion" "0.4.0"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MyEnglish" "Publisher" "MrClement"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MyEnglish" "DisplayIcon" "$INSTDIR\MyEnglish.ico"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MyEnglish" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MyEnglish" "UninstallString" '"$INSTDIR\Uninstall.exe"'
  WriteRegDWORD HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MyEnglish" "NoModify" 1
  WriteRegDWORD HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MyEnglish" "NoRepair" 1
SectionEnd

Section "Uninstall"
  SetShellVarContext current
  Delete "$DESKTOP\My English.lnk"
  Delete "$SMPROGRAMS\My English\My English.lnk"
  RMDir "$SMPROGRAMS\My English"
  RMDir /r "$INSTDIR\resources"
  RMDir /r "$INSTDIR\locales"
  Delete "$INSTDIR\MyEnglish.ico"
  Delete "$INSTDIR\Uninstall.exe"
  Delete "$INSTDIR\LICENSE.electron.txt"
  Delete "$INSTDIR\LICENSES.chromium.html"
  Delete "$INSTDIR\My English.exe"
  Delete "$INSTDIR\chrome_100_percent.pak"
  Delete "$INSTDIR\chrome_200_percent.pak"
  Delete "$INSTDIR\d3dcompiler_47.dll"
  Delete "$INSTDIR\dxcompiler.dll"
  Delete "$INSTDIR\electron_wer.dll"
  Delete "$INSTDIR\ffmpeg.dll"
  Delete "$INSTDIR\icudtl.dat"
  Delete "$INSTDIR\resources.pak"
  Delete "$INSTDIR\snapshot_blob.bin"
  Delete "$INSTDIR\v8_context_snapshot.bin"
  Delete "$INSTDIR\version"
  Delete "$INSTDIR\vk_swiftshader.dll"
  Delete "$INSTDIR\vk_swiftshader_icd.json"
  Delete "$INSTDIR\vulkan-1.dll"
  ; Deliberately retain My English Data and other user files.
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MyEnglish"
  DeleteRegKey HKCU "Software\MyEnglish"
SectionEnd
