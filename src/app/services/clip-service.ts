import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { CONSTANTS } from '../constants';
import { ClipGenerationData } from '../models/clip-generation-data';

export interface Clip {
  title: string;
  url: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClipService {
  private apiUrl = CONSTANTS.BACKEND_DOMAIN + CONSTANTS.API_PREFIX + CONSTANTS.GENERATE_CLIPS_ENDPOINT;

  constructor(private http: HttpClient) {}

  generateClips(clipData: ClipGenerationData): Observable<Clip[]> {
    return this.http.post<any>(this.apiUrl, clipData).pipe(
      map(response =>
        response.highlights.map((highlight: any, index: number) => ({
          title: `Clip ${index + 1}`,
          url: CONSTANTS.BACKEND_DOMAIN + highlight.url
        }))
      )
    );
  }
}
