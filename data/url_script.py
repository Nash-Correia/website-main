import requests 
from bs4 import BeautifulSoup 
import csv 
import json


page_url = []
for i in range(1,18):
    url = f"https://www.iiasadvisory.com/institutional-eye/page/{i}"

    page = requests.get(url)
    soup = BeautifulSoup(page.text, 'html.parser')
    divTag = soup.find_all("div", {"class": "style-inr8empvinlineContent"})
    for tag in divTag:  
        if tag.find('div',class_='s_pQyQInlineSkin') is not None:
            category = tag.find('div',class_='s_pQyQInlineSkin').decompose()
            ptag = tag.find("a")
            page_url.append(ptag.attrs['href'])
        else :
            ptag = tag.find("a")
            page_url.append(ptag.attrs['href'])

    to_json = json.dumps(page_url)
    print(f"Scraping page {i} Done")

# print (len(page_url))

print(page_url)

