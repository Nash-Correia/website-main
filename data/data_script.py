import requests 
from bs4 import BeautifulSoup 
import json

with open('/home/sourav/projects/webscraping/institutional_eye_urls.json') as f:
    urls = json.load(f)

for url in urls:

    r = requests.get(url) 
    content = r.content
    soup = BeautifulSoup(content,'html.parser')
    alls = []
#   contents = soup.find_all('div',{'class':'blog-post-title-font'})
    all={}
    
    #category
    if soup.find('div',class_='_29Euw MQFQm') is not None:
        all['category'] = soup.find('div',class_='_29Euw MQFQm').get_text()

    else :
        all['category']= 'None'
        alls.append(all)

    #title    
    if soup.find('span', class_='blog-post-title-font') is not None:
        all['title'] = soup.find('span', class_='blog-post-title-font').get_text()

    else :
        all['title']= 'None'

    #date    
    if soup.find('span',class_='post-metadata__date time-ago').get_text() is not None:
        all['date'] = soup.find('span',class_='post-metadata__date time-ago').get_text()

    else :
        all['date'] = 'None'
  
    #image    
    if soup.find('img',class_='_1Fjtc') is not None:
        img= soup.find('img',class_='_1Fjtc')
        all['image'] = img.attrs['src']

    else :
        all['image']= 'None'

    #blog_content 
    if soup.find('img', class_='_1Fjtc _2E02D') is not None:
        content = soup.find('img', class_='_1Fjtc _2E02D').decompose()
        content = soup.find('div',class_='kaqlz _1FQ9t blog-post-page-font zJfAe').decode_contents()
        all['blog_content'] = "".join([str(x) for x in content])
    else:
        content = soup.find('div',class_='kaqlz _1FQ9t blog-post-page-font zJfAe').decode_contents()
        all['blog_content'] = "".join([str(x) for x in content])
    
    #tags
    if soup.find('div',class_='NtKSQ') is not None:
        all['tags'] = soup.find('div',class_='NtKSQ').get_text()

    else :
        all['tags']= 'None'
        
        
    alls.append(all)

    to_json = json.dumps(alls)
    print(to_json)
# # filename = 'inspirationals.csv'
# with open(filename, 'w', newline='') as f: 
#     w = csv.DictWriter(f,['Title','Date','Image','Content','Tags']) 
#     w.writeheader() 
#     for all in alls: 
#         w.writerow(all)
    
#     print(category)