"""Optional UI smoke tests. Requires Python playwright and Chromium; server running."""
import os
from playwright.sync_api import sync_playwright, expect
base=os.environ.get('APP_URL','http://127.0.0.1:8787')
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
    context=browser.new_context(viewport={'width':1366,'height':900})
    page=context.new_page();errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto(base);page.get_by_role('heading',name="¡Hola! Let's learn English.").wait_for()
    page.screenshot(path='/tmp/aprobar-desktop.png',full_page=True)
    page.locator('#nav [data-action="nav:basics"]').click();page.locator('[data-action="basic:0"]').click()
    for answer in ['am','is','are']:
        page.locator('.option').filter(has_text=answer).all()
        page.locator('.option').filter(has_text=answer).first.click()
        page.get_by_role('button',name='Siguiente' if answer!='are' else 'Ver resultado',exact=True).click()
    assert page.get_by_role('heading',name='¡Práctica completada!').is_visible()
    # Actual basic progress from correct responses, or at least one attempt persisted.
    assert page.evaluate("JSON.parse(localStorage.getItem('aprobar-ingles-v01')).attempts.length") == 1
    page.locator('#nav [data-action="nav:units"]').click();expect(page.locator('.unit-card')).to_have_count(10)
    page.locator('[data-action="unit:3"]').click();page.locator('[data-action="unit:3:listen"]').click()
    page.locator('[data-action="listen:u3-1"]').click()
    page.locator('audio').wait_for()
    page.wait_for_function("document.querySelector('audio').readyState >= 1",timeout=12000)
    assert page.locator('audio').evaluate('(a)=>a.duration')>10
    page.locator('#rate').select_option('0.8');assert page.locator('audio').evaluate('(a)=>a.playbackRate')==0.8
    for correct in ['No network connection','Wi-Fi','Yes']:
        page.locator('.option').filter(has_text=correct).first.click()
        page.get_by_role('button',name='Ver resultado' if correct=='Yes' else 'Siguiente',exact=True).click()
    assert '10.0 / 10' in page.locator('.stat').inner_text()
    page.locator('#nav [data-action="nav:writing"]').click();page.locator('#writingSelect').select_option('7')
    page.locator('#draft').fill('Dear Customer, we are very sorry about the problem. We will repair your computer tomorrow. Yours faithfully.')
    for c in page.locator('[data-check]').all(): c.check()
    page.locator('[data-action="reviewwrite:7"]').click();assert 'Revisión completada' in page.locator('#writingFeedback').inner_text()
    page.reload();assert 'Dear Customer' in page.locator('#draft').input_value()
    page.locator('#nav [data-action="nav:vocab"]').click();page.locator('#filter').select_option('1');page.locator('#wordSearch').fill('keyboard');expect(page.locator('#wordRows tr:visible')).to_have_count(1)
    page.locator('[data-action="flash:1"]').click();page.locator('[data-action="reveal"]').click();page.locator('[data-action="flashmark:1"]').click()
    page.locator('#nav [data-action="nav:exam"]').click();page.locator('[data-action="exam:1"]').click();page.locator('.option').first.click();assert 'Respuesta registrada' in page.locator('.feedback').inner_text();assert page.locator('.option.correct').count()==0
    page.locator('#nav [data-action="nav:home"]').click()
    page.wait_for_function("navigator.serviceWorker.controller !== null",timeout=20000)
    context.set_offline(True);page.reload();assert page.get_by_role('heading',name="¡Hola! Let's learn English.").is_visible()
    page.locator('#nav [data-action="nav:listening"]').click();page.locator('[data-action="listen:u1-1"]').click();page.wait_for_function("document.querySelector('audio').readyState >= 1",timeout=10000)
    context.set_offline(False)
    page.goto(base+'/#b1/route/A0');page.get_by_role('heading',name='Academia de inglés · A0–B1').wait_for()
    page.locator('[data-action="b1lesson:b1:overview"]').click()
    page.locator('[data-action="b1lesson:b1:grammar"]').first.click()
    page.locator('[data-action="b1grammar:b1"]').click()
    page.locator('.option').filter(has_text='am').first.click()
    page.locator('[data-action="next"]').click()
    page.goto(base+'/#b1lesson/b1/writing')
    page.locator('#b1Draft').fill('Hello! I am Alex. I study at college.')
    assert 'palabras' in page.locator('#b1WordCount').inner_text()
    page.reload(); assert 'Hello!' in page.locator('#b1Draft').input_value()
    page.locator('[data-action="b1checkwrite:b1"]').click()
    assert 'Comprobaciones orientativas' in page.locator('#b1Feedback').inner_text()
    page.goto(base+'/#b1lesson/b1/listening');page.locator('[data-action="b1listening:b1"]').click();page.wait_for_function("document.querySelector('audio').readyState >= 1",timeout=12000)
    assert page.locator('audio').evaluate('(a)=>a.duration')>1
    assert not errors,errors
    mobile=browser.new_page(viewport={'width':390,'height':844});mobile.goto(base);mobile.screenshot(path='/tmp/aprobar-mobile.png',full_page=True);assert mobile.evaluate('document.documentElement.scrollWidth <= innerWidth');mobile.locator('#menu').click();mobile.locator('#nav [data-action="nav:units"]').click();expect(mobile.locator('.unit-card')).to_have_count(10);assert mobile.evaluate('document.documentElement.scrollWidth <= innerWidth')
    for width in [320,390,430]:
        mobile.set_viewport_size({'width':width,'height':844})
        for route in ['b1/route/A0','b1/vocab/B1','b1lesson/b27/writing','b1lesson/b27/speaking']:
            mobile.goto(base+'/#'+route);mobile.wait_for_timeout(150)
            assert mobile.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,route)
    mobile.screenshot(path='/tmp/aprobar-mobile-b1.png',full_page=True)
    print('PASS: navigation, basic quiz, listening and speed, writing persistence, vocab filter, flashcards, exam feedback, offline audio, mobile layout.')
    browser.close()
