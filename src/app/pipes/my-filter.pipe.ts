import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'myFilter'

})
export class MyFilterPipe implements PipeTransform {

  transform(items: any, search: any, fields: string[]) {
    
    if (!items) {
      return []
    }
    if (!search) {
      return items
    }


    search = search.toLowerCase();

    function getNestedValue(obj: any, path: string): any {
      
      return path.split('.').reduce((acc, key) => acc?.[key], obj);
    }



    
    


    return items.filter((item : any) =>
      fields.some(field  =>{    
        // item[field]?.toString().toLowerCase().includes(search)
        const value = getNestedValue(item, field)
        
        return value?.toString().toLowerCase().includes(search);

  })
    );


  }

}
