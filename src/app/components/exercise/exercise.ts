import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FeedbackMessages } from '../../enums/enums/exersice.enum';
import { Subscription } from 'rxjs';
import { ServerMessage, WebSocketService } from '../../services/web-socket-service';

interface ExerciseInfo {
  name: string;
  correctForm: string;
  mainMuscles: string;
  accessoryMuscles: string;
  image: string;
}

@Component({
  selector: 'app-exercise',
  imports: [],
  templateUrl: './exercise.html',
  styleUrl: './exercise.css',
})
export class Exercise {
  exerciseCode: string = '';
  exerciseName: string = '';
  exerciseCorrectly: string = '';
  musclesInvolved: string = '';
  accessoryMusclesInvolved: string = '';
  imageUrl: string = '';
  defaultImage = 'assets/images/default.png';
  bodyPoints: { x: number; y: number; label: string }[] = [];

  private sub?: Subscription;

  private exercises: Record<string, ExerciseInfo> = {
    BB: {
      name: 'هالتر سینه',
      correctForm: `روى ميز صاف دراز بكشيد، پاها را محكم روى زمين بكذاريد.
      هالتر را كمى بيشتر از عرض شانه بكيريد.
      در حالى كه تيغه هاى شانه را به هم نزديك كردهايد، هالتر را از پايه جدا كنيد و با كنترل تا نزديك وسط سينه پايين بياوريد.
      سپس با انقباض عضله سينه، آن را به بالا برگردانيد.
      در تمام طول حركت، كمر را كمى قوس‌دار نگه داريد و باسن را از ميز جدا نكنيد.`,
      mainMuscles: 'عضله سينه‌ای بزرگ',
      accessoryMuscles: 'جلوی سرشانه و پشت بازو',
      image: 'assets/images/chest-halter-img.png',
    },
    LP: {
      name: 'پرس پا ماشین',
      correctForm: `در دستگاه پرس پا بنشینید، پاها را به اندازه عرض شانه باز کنید.
      پاها را روی صفحه قرار دهید و با کنترل صفحه را پایین بیاورید تا زانوها زاویه 90 درجه بگیرند.
      سپس با فشار دادن پاها، صفحه را بالا ببرید.`,
      mainMuscles: 'چهارسر ران',
      accessoryMuscles: 'سرینی و همسترینگ',
      image: 'assets/images/press-leg-machine.png',
    },
    CB: {
      name: 'هالتر پشت بازو',
      correctForm: `روی میز صاف دراز بکشید، هالتر را با فاصله کمی کمتر از عرض شانه بگیرید.
      در حالی که بازوها ثابت هستند، هالتر را تا نزدیکی پیشانی پایین بیاورید و دوباره بازوها را صاف کنید.`,
      mainMuscles: 'پشت بازو (سه‌سر بازویی)',
      accessoryMuscles: 'ساعد',
      image: 'assets/images/barbell-back-img.png',
    },
    IB: {
      name: 'هالتر بالا سینه پرس',
      correctForm: `روی میز شیب‌دار بنشینید و هالتر را با فاصله کمی بیشتر از عرض شانه بگیرید.
      هالتر را از پایه جدا کنید، با کنترل پایین بیاورید تا به بالای سینه برسد، سپس دوباره بالا ببرید.`,
      mainMuscles: 'بخش بالایی عضله سینه',
      accessoryMuscles: 'جلوی سرشانه و پشت بازو',
      image: 'assets/images/barbell-overhead-chest-press.png',
    },
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private wsService: WebSocketService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.exerciseCode = params['code'];
      this.loadExercise(this.exerciseCode);

      // this.sub = this.wsService.listen().subscribe((msg: ServerMessage) => {
      //   if (msg.type === 'position') {
      //     this.bodyPoints = [msg.payload];
      //   } else if (msg.type === 'feedback') {
      //     const { code } = msg.payload;
      //     this.router.navigate(['/analysis'], { queryParams: { code } });
      //   }
      // });

      this.route.queryParams.subscribe((params) => {
        this.exerciseCode = params['code'];
        this.loadExercise(this.exerciseCode);

        console.log('[Exercise] listening to websocket...');
        this.sub = this.wsService.listen().subscribe((msg: ServerMessage) => {
          console.log('[Exercise] received:', msg);

          if (msg.type === 'position') {
            this.bodyPoints = [msg.payload];
          } else if (msg.type === 'feedback') {
            const { code } = msg.payload;
            console.log('[Exercise] navigating to analysis with code', code);
            this.router.navigate(['/analysis'], { queryParams: { code } });
          }
        });
      });

      // this.sub = this.wsService.listen().subscribe((msg: ServerMessage) => {
      //   if (msg.type === 'position') {
      //     this.bodyPoints = [msg.payload];
      //   }
      //   // No navigation anymore — only update live points
      // });
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  loadExercise(code: string) {
    const exercise = this.exercises[code];
    if (exercise) {
      this.exerciseName = exercise.name;
      this.exerciseCorrectly = exercise.correctForm;
      this.musclesInvolved = exercise.mainMuscles;
      this.accessoryMusclesInvolved = exercise.accessoryMuscles;
      this.imageUrl = exercise.image;
    } else {
      this.exerciseName = 'تمرین ناشناخته';
      this.exerciseCorrectly = '';
      this.imageUrl = this.defaultImage;
    }
  }

  handleServerResponse(code: string) {
    const message = FeedbackMessages[code];
    if (message) {
      this.router.navigate(['/analysis'], { queryParams: { code } });
    } else {
      console.warn('Unknown feedback code:', code);
    }
  }

  onImageError(event: Event) {
    (event.target as HTMLImageElement).src = this.defaultImage;
  }

  goToModeSelector() {
    this.router.navigate(['/']);
  }
}
