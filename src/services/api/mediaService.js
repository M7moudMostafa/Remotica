import { MEDIA_SORT_BY, MEDIA_TYPES } from '@/types';
import { httpClient } from './httpClient';

function normalizeListResponse(payload) {
  if (Array.isArray(payload)) {
    return { titles: payload };
  }

  const titles =
    payload?.titles ??
    payload?.results ??
    payload?.items ??
    payload?.data ??
    [];

  return {
    titles,
    totalCount: payload?.totalCount,
    nextPageToken: payload?.nextPageToken,
  };
}

function buildTitlesQueryParams(params) {
  const query = new URLSearchParams();

  if (params.types && params.types.length > 0) {
    for (const type of params.types) {
      query.append('types', type);
    }
  }

  if (params.genres && params.genres.length > 0) {
    for (const genre of params.genres) {
      query.append('genres', genre);
    }
  }

  if (params.sortBy) query.set('sortBy', params.sortBy);
  if (params.sortOrder) query.set('sortOrder', params.sortOrder);
  if (typeof params.startYear === 'number') query.set('startYear', String(params.startYear));
  if (typeof params.endYear === 'number') query.set('endYear', String(params.endYear));
  if (typeof params.minAggregateRating === 'number') {
    query.set('minAggregateRating', String(params.minAggregateRating));
  }
  if (params.pageToken) query.set('pageToken', params.pageToken);
  if (typeof params.limit === 'number') query.set('limit', String(params.limit));

  return query;
}

export const mediaService = {
  async getTitles(params = {}, signal) {
    const query = buildTitlesQueryParams(params);
    const response = await httpClient.get('/titles', {
      params: query,
      signal,
    });
    return normalizeListResponse(response.data);
  },

  async getTitleById(id, signal) {
    const response = await httpClient.get(`/titles/${encodeURIComponent(id)}`, {
      signal,
    });
    return response.data;
  },

  async searchTitles(query, limit = 20, signal) {
    const response = await httpClient.get('/search/titles', {
      params: { query, limit },
      signal,
    });
    return normalizeListResponse(response.data);
  },

  async getPopularMovies(signal) {
    return this.getTitles(
      {
        types: [MEDIA_TYPES.MOVIE],
        sortBy: MEDIA_SORT_BY.POPULARITY,
      },
      signal,
    );
  },

  async getTopRatedMovies(signal) {
    return this.getTitles(
      {
        types: [MEDIA_TYPES.MOVIE],
        sortBy: MEDIA_SORT_BY.USER_RATING,
      },
      signal,
    );
  },

  async getPopularSeries(signal) {
    return this.getTitles(
      {
        types: [MEDIA_TYPES.TV_SERIES, MEDIA_TYPES.TV_MINI_SERIES],
        sortBy: MEDIA_SORT_BY.POPULARITY,
      },
      signal,
    );
  },

  async getTopRatedSeries(signal) {
    return this.getTitles(
      {
        types: [MEDIA_TYPES.TV_SERIES, MEDIA_TYPES.TV_MINI_SERIES],
        sortBy: MEDIA_SORT_BY.USER_RATING,
      },
      signal,
    );
  },
};
