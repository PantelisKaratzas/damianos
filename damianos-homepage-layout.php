<?php
/**
 * Plugin Name: Damianos – Homepage Layout
 * Description: Homepage actions, animated inline private coaching form, portrait, philanthropy layout and gold motion styling.
 * Version: 2.4.0
 * Requires PHP: 7.4
 * License: GPL-2.0-or-later
 */
if (!defined('ABSPATH')) exit;
// Run the outer buffer last, after the existing Profile & Vision and Coaching plugins.
add_action('template_redirect',function(){
 if (is_feed() || is_customize_preview() || is_admin()) return;
 if (is_front_page()) ob_start('kdhl_transform');
 elseif (is_page(['about','businesses','wolves-finest'])) ob_start('kdhl_group_copy');
},-1000);
function kdhl_transform($html){
 if (!is_string($html)) return $html;
 // Reorder the complete existing biography and charity sections, without rewriting their contents.
 $charity='~<section\b[^>]*\bid="philanthropy"[^>]*>.*?</section>~su';
 $bio='~<section\b[^>]*>(?:(?!</section>).)*?<p\b[^>]*class="eyebrow"[^>]*>\s*(?:Ο ΑΝΘΡΩΠΟΣ ΠΙΣΩ ΑΠΟ ΤΟ ΟΡΑΜΑ|THE MAN BEHIND THE VISION)\s*</p>(?:(?!</section>).)*?</section>~su';
 if(preg_match($charity,$html,$cm) && preg_match($bio,$html,$bm)){
   $without=preg_replace($charity,'',$html,1);
   $without=preg_replace($bio,'',$without,1);
   $anchor='~<section\b[^>]*class="hero"[^>]*>.*?</section>(?:\s*<div class="marquee">.*?</div>\s*</div>)?~su';
   if(preg_match($anchor,$without,$hero,PREG_OFFSET_CAPTURE)){
      $pos=$hero[0][1]+strlen($hero[0][0]);
      $html=substr_replace($without,"\n".$bm[0]."\n".$cm[0]."\n",$pos,0);
   }
 }
 // Only replace the hero photo, leaving the biography portrait as it was.
 $portrait=esc_url(add_query_arg('ver','2.4.0',plugins_url('hero-portrait.png',__FILE__)));
 $html=preg_replace_callback('~(<(?:div|figure)\b[^>]*class="[^"<>]*\b(?:hero-photo|portrait)\b[^"<>]*"[^>]*>\s*<img\b)([^>]*)(>)~su',function($m)use($portrait){
   $attrs=preg_replace('~\s+(?:src|srcset|sizes|width|height|data-src|data-srcset|data-lazy-src|data-lazy-srcset|style|loading|fetchpriority)=(?:"[^"]*"|\'[^\']*\')~i','',$m[2]);
   return $m[1].' src="'.$portrait.'" width="820" height="1425" loading="eager" fetchpriority="high"'.$attrs.$m[3];
 },$html,1)??$html;
 if(preg_match($charity,$html)){
   if(strpos($html,'kdhl-charity-link')===false){
     $label=function_exists('kd_t')?kd_t('Φιλανθρωπικό έργο','Philanthropy'):'Φιλανθρωπικό έργο';
     $button='<a class="btn outline kdhl-charity-link" href="#philanthropy">'.esc_html($label).' <span aria-hidden="true">→</span></a>';
     $html=preg_replace_callback('~(<div\b[^>]*class="hero-copy[^"]*"[^>]*>.*?<div\b[^>]*class="actions[^"]*"[^>]*>)(.*?)(</div>)~su',function($m)use($button){return $m[1].$m[2].$button.$m[3];},$html,1)??$html;
   }
 }
 return kdhl_group_copy($html);
}
// Replace the old numeric claim only in known business copy; keep unrelated numbers intact.
function kdhl_group_copy($html){
 if(!is_string($html)) return $html;
 $html=preg_replace_callback('~<div\b[^>]*class="stat(?:\s+kdpu-business-count)?"[^>]*>\s*(?:25\+|3\+?)\s*</div>\s*<p\b[^>]*class="eyebrow"[^>]*>\s*(Επιχειρήσεις υπό διαχείριση|Businesses under active management|Businesses under management)\s*</p>~u',function($m){
   $en=substr($m[1],0,10)==='Businesses';
   return '<div class="kdhl-group-label">'.($en?'Business Group':'Όμιλος επιχειρήσεων').'</div><p class="kdhl-group-name">'.($en?'Konstantinos Damianos':'Κωνσταντίνος Δαμιανός').'</p>';
 },$html)??$html;
 return strtr($html,[
  'Με εμπειρία στη διαχείριση 3+ επιχειρήσεων'=>'Μέσα από τον δικό μου όμιλο επιχειρήσεων, «Κωνσταντίνος Δαμιανός»',
  'Με εμπειρία στη διαχείριση 3 επιχειρήσεων'=>'Μέσα από τον δικό μου όμιλο επιχειρήσεων, «Κωνσταντίνος Δαμιανός»',
  'With experience managing 3+ businesses'=>'Through my own business group, Konstantinos Damianos',
  'With experience managing 3 businesses'=>'Through my own business group, Konstantinos Damianos',
  'Επιχειρηματίας με ενεργό ρόλο στη διαχείριση περισσότερων από 25 επιχειρήσεων'=>'Επιχειρηματίας, επικεφαλής του ομίλου επιχειρήσεων «Κωνσταντίνος Δαμιανός»',
  'Επιχειρηματίας με ενεργό ρόλο στη διαχείριση 3+ επιχειρήσεων'=>'Επιχειρηματίας, επικεφαλής του ομίλου επιχειρήσεων «Κωνσταντίνος Δαμιανός»',
  'Entrepreneur with an active role in managing more than 25 businesses'=>'Entrepreneur, head of the Konstantinos Damianos business group',
  'Entrepreneur with an active role in managing 3+ businesses'=>'Entrepreneur, head of the Konstantinos Damianos business group',
  'έχοντας ενεργό ρόλο στη διαχείριση 3+ επιχειρήσεων'=>'έχοντας τον δικό του όμιλο επιχειρήσεων, «Κωνσταντίνος Δαμιανός»',
  'έχοντας ενεργό ρόλο στη διαχείριση περισσότερων από 25 επιχειρήσεων'=>'έχοντας τον δικό του όμιλο επιχειρήσεων, «Κωνσταντίνος Δαμιανός»',
  'Konstantinos Damianos holds an active management role across 3+ businesses'=>'Konstantinos Damianos leads his own business group',
  'Konstantinos Damianos holds an active management role across more than 25 businesses'=>'Konstantinos Damianos leads his own business group',
  '3+ επιχειρήσεις. Ένα κοινό όραμα.'=>'Όμιλος επιχειρήσεων Κωνσταντίνος Δαμιανός. Ένα κοινό όραμα.',
  '25+ επιχειρήσεις. Ένα κοινό όραμα.'=>'Όμιλος επιχειρήσεων Κωνσταντίνος Δαμιανός. Ένα κοινό όραμα.',
  '3+ businesses. One shared vision.'=>'Konstantinos Damianos Business Group. One shared vision.',
  '25+ businesses. One shared vision.'=>'Konstantinos Damianos Business Group. One shared vision.',
  '>3+ επιχειρήσεις<'=>'>Όμιλος επιχειρήσεων Κωνσταντίνος Δαμιανός<',
  '>25+ επιχειρήσεις<'=>'>Όμιλος επιχειρήσεων Κωνσταντίνος Δαμιανός<',
  '>3+ businesses<'=>'>Konstantinos Damianos Business Group<',
  '>25+ businesses<'=>'>Konstantinos Damianos Business Group<',
 ]);
}
// Keep the existing form, AJAX endpoint and localized nonce. Only change its layout script,
// because v1.0.1 otherwise moves the entire section back down beside the footer.
add_filter('script_loader_src',function($src,$handle){
 if($handle==='damianos-coaching' && is_front_page()) return add_query_arg('ver','2.4.0',plugins_url('coaching.js',__FILE__));
 return $src;
},999,2);
add_action('wp_enqueue_scripts',function(){
 if(!is_front_page())return;
 wp_register_style('kdhl-layout',false,[], '2.4.0'); wp_enqueue_style('kdhl-layout');
 wp_enqueue_style('kdhl-coaching-layout',plugins_url('layout.css',__FILE__),['kdhl-layout'],'2.4.0');
 wp_add_inline_style('kdhl-layout','.kdhl-group-label{font-size:clamp(22px,3.2vw,40px);font-weight:600;line-height:1.2;color:var(--gold,#c5a46d);margin:0 0 16px;overflow-wrap:break-word}.kdhl-group-name{font-size:clamp(17px,2vw,24px);line-height:1.4;margin:0 0 20px;overflow-wrap:break-word}.hero .actions{flex-wrap:wrap} #philanthropy,#online-coaching{scroll-margin-top:110px} body .hero .hero-photo{background:transparent!important;overflow:visible!important} body .hero .hero-photo:before,body .hero .hero-photo:after,body .hero .portrait:before,body .hero .portrait:after{display:none!important} body .hero .hero-photo,body .hero .portrait{background:none!important;border:0!important;box-shadow:none!important} body .hero .portrait img{display:block!important;background:none!important;border:0!important;box-shadow:none!important;filter:none!important;object-fit:contain!important;object-position:center bottom!important;width:100%!important;height:auto!important;max-width:100%!important} body .hero .hero-photo img{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;object-fit:contain!important;object-position:center bottom!important;mask-image:none!important;-webkit-mask-image:none!important;filter:none!important;border:0!important;background:transparent!important} @media(max-width:760px){body .hero .hero-photo{min-height:0!important;aspect-ratio:4/5;max-height:72svh}}');
},100);

add_action('wp_enqueue_scripts',function(){if(is_front_page() && !wp_script_is('damianos-coaching','enqueued')) wp_enqueue_script('kdhl-layout-script',plugins_url('coaching.js',__FILE__),[],'2.4.0',true);},200);

// Visual polish is isolated from coaching and store functionality and loaded only on the homepage.
add_action('wp_enqueue_scripts',function(){
 if(!is_front_page())return;
 wp_enqueue_style('kdhl-gold-motion',plugins_url('gold-motion.css',__FILE__),['kdhl-coaching-layout'],'2.4.0');
 wp_enqueue_script('kdhl-gold-motion',plugins_url('gold-motion.js',__FILE__),[],'2.4.0',true);
},1000);

// Mobile refinements are loaded last and do not affect desktop or WooCommerce pages.
add_action('wp_enqueue_scripts',function(){
 if(!is_front_page())return;
 wp_enqueue_style('kdhl-mobile',plugins_url('mobile.css',__FILE__),['kdhl-gold-motion'],'2.4.0');
},1100);

// Use the supplied original transparent wolf artwork for the site brand and Wolves Finest page.
add_action('wp_enqueue_scripts',function(){
 if(is_admin()) return;
 wp_enqueue_script('kdhl-wolf-brand',plugins_url('wolf-brand.js',__FILE__),[], '2.4.1',true);
},1200);
