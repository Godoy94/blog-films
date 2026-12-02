import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { PostsListComponent } from './posts-list.component';

describe('PostsListComponent', () => {
  let fixture: ComponentFixture<PostsListComponent>;

  beforeEach(() => {
    localStorage.removeItem('blog-filmes.posts');
    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [PostsListComponent],
      schemas: [NO_ERRORS_SCHEMA]
    });
    fixture = TestBed.createComponent(PostsListComponent);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should show the seeded Breaking Bad post', () => {
    expect(fixture.nativeElement.textContent).toContain('Breaking Bad');
    expect(fixture.nativeElement.textContent).toContain('Série');
    expect(fixture.nativeElement.textContent).toContain('2008–2013');
  });

  it('should delete a post only after confirmation', () => {
    const ask = fixture.nativeElement.querySelector('button.btn-outline-secondary') as HTMLButtonElement;
    ask.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Excluir este post deste navegador?');

    const confirm = fixture.nativeElement.querySelector('button.btn-danger') as HTMLButtonElement;
    confirm.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Nenhum post por aqui');
  });

  it('should keep the post when deletion is cancelled', () => {
    const ask = fixture.nativeElement.querySelector('button.btn-outline-secondary') as HTMLButtonElement;
    ask.click();
    fixture.detectChanges();
    const cancel = Array.from(fixture.nativeElement.querySelectorAll('button'))
      .find((button) => (button as HTMLButtonElement).textContent?.includes('Cancelar')) as HTMLButtonElement;
    cancel.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Breaking Bad');
    expect(fixture.nativeElement.textContent).not.toContain('Excluir este post deste navegador?');
  });
});
