import { Injectable, inject } from '@angular/core';
import { DocumentData, Firestore, Query, collection, getDocs, query } from '@angular/fire/firestore';
import { from, map, Observable } from 'rxjs';
import { Property } from '../models/property.model';

@Injectable({
    providedIn: 'root'
})
export class PropertyService {
    private firestore = inject(Firestore);

    getProperties(): Observable<Property[]> {
        const propertiesCollection = collection(this.firestore, 'users/s2Vv3C4oHp9M0MVPrqg0/properties') as Query<DocumentData, DocumentData>;
        return from(getDocs(propertiesCollection)).pipe(map((snapshot: any) => {
            return snapshot.docs.map((doc: any) => ({
                id: doc.id,
                ...doc.data()
            }));
        })) as Observable<Property[]>;
    }
}
