import { Routes } from '@angular/router';


export const routes: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('../app/layout/mainlayoutcomponent/mainlayoutcomponent').then(m => m.Mainlayoutcomponent),
        children: [
            {
                path: '',
                pathMatch: 'full',
                redirectTo: 'binary'
            },
            {
                path: 'binary',
                loadComponent: () => import('./shared/binary-component/binary-component').then(m => m.BinaryComponent)
            },
            {
                path: 'decimal',
                loadComponent: () => import('./shared/decimal-component/decimal-component').then(m => m.DecimalComponent)
            },
            {
                path: 'hexadecimal',
                loadComponent: () => import('./shared/hexadecimal-component/hexadecimal-component').then(m => m.HexadecimalComponent)
            }
        ]
    }
];
