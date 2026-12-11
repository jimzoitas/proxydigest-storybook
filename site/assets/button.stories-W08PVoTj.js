import{j as e}from"./iframe-C26-25S-.js";/* empty css                      */import{D as ae,A as ne}from"./blocks-Dv54ETCz.js";import{G as X}from"./GradientButton-0lgZozSq.js";import{B as n}from"./button-CK6v3UKB.js";import{b as Q,a as te,c as ie,d as T,e as q,f as re,g as se,h as oe,i as le,j as ce,k as de}from"./button-options-CPRis3fN.js";import{c as pe}from"./createLucideIcon-BtPp-p-H.js";import{P as o}from"./plus--b_jswwa.js";import{X as M}from"./x-DlDi-k_0.js";import{S as J}from"./sparkles-BZnaeAC8.js";import{C as ue}from"./chevron-down-D2F6toss.js";import"./preload-helper-PPVm8Dsz.js";import"./index-ChId7KgD.js";import"./index-CV_IvwH7.js";import"./index-D3foNAjU.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CTmp0wnp.js";import"./useRender-DhpR4-Xb.js";import"./useRenderElement-Bm0Spjix.js";import"./Indicator-adZELI3Z.js";import"./cn-a2cGjBH1.js";import"./Button-wRmx7Bnl.js";import"./useButton-DODLIvun.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CKDWqpnr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CDQkQLRR.js";const me=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],U=pe("mail",me),{expect:r,fn:he,userEvent:u,within:l}=__STORYBOOK_MODULE_TEST__,{filterArgTypes:ge}=__STORYBOOK_MODULE_PREVIEW_API__;function be(){return e.jsxs(e.Fragment,{children:[e.jsx(ae,{}),e.jsx("h2",{children:"Intent and emphasis"}),e.jsx("p",{children:"Use Action for standard tasks, Destructive for removal, Function for blue utility actions and ProxyAI for assistant actions. Accent Purple and Accent Golden provide the two accent palettes. Each intent offers Primary, Secondary, Tertiary (Outline) and Ghost emphasis."}),e.jsx("p",{children:"The playground starts with Action / Primary and a leading plus. Choose a size, place a decorative icon beside the label or select Icon only. Give an icon-only control a name that describes its action."}),e.jsx("h2",{children:"API and usage"}),e.jsxs("p",{children:[e.jsx("code",{children:"intent"})," and ",e.jsx("code",{children:"emphasis"})," set the appearance. Omitting ",e.jsx("code",{children:"size"})," uses Medium (36px). Use"," ",e.jsx("code",{children:'type="button"'})," for a non-submit action inside a form. Use"," ",e.jsx("code",{children:"asChild"})," for a link that needs button styling. Existing"," ",e.jsx("code",{children:"variant"})," and GradientButton callers retain their compatibility mappings."]}),e.jsx("h2",{children:"Sizes"}),e.jsxs("p",{children:["XSmall (28px), Small (32px), Medium (36px), Regular (40px) and Large (44px) use the same heights for labeled and icon-only buttons. XXSmall (24px) is available only for icon actions. For example,"," ",e.jsx("code",{children:'size="xsmall"'})," gives a 28px text button. Add"," ",e.jsx("code",{children:"iconOnly"})," for a 28px square and supply an accessible name. At the standard font size, labels measure 12px on XSmall and Small, 14px on Medium and Regular, and 16px on Large. Large icons and loading indicators measure 18px. The 24px XXSmall square has 4px corners. Standard corners match the capped input scale: XSmall 4px, Small 6px, and Medium, Regular and Large 8px. ProxyAI retains its explicit pill shape. Text and icons scale with the root font size."]}),e.jsx("h2",{children:"Shape, fill and glyphs"}),e.jsxs("p",{children:["Use ",e.jsx("code",{children:'shape="circle"'})," with ",e.jsx("code",{children:"iconOnly"})," for a circular action at any of the six sizes. Labeled controls keep their normal shape. ProxyAI Primary supports ",e.jsx("code",{children:'fill="solid"'})," for the established teal action; the default remains its gradient. Other intents and emphasis levels retain their usual fill."," ",e.jsx("code",{children:'iconSize="medium"'})," selects 20px glyphs and"," ",e.jsx("code",{children:'iconSize="large"'})," selects 24px; default follows the control size.",e.jsx("code",{children:'iconTone="action"'})," uses neutral action ink for the glyph only. These choices also work with loading, indicators and"," ",e.jsx("code",{children:"asChild"}),". Circular actions retain the selected intent and emphasis interaction states, including the canonical outline hover."]}),e.jsx("h2",{children:"Indicator"}),e.jsxs("p",{children:["Use ",e.jsx("code",{children:"indicator"})," for a positive count, short text such as",e.jsx("code",{children:"99+"}),", or ",e.jsx("code",{children:"true"})," for a dot. Zero, negative or nonfinite numbers, blank text and false hide it. Button composes the shared Feedback Indicator and places it at the upper end corner. Indicator is decorative here: include its meaning in the action name, for example ",e.jsx("code",{children:'aria-label="Filters, 3 applied"'}),". It stays visible during loading and works with ",e.jsx("code",{children:"asChild"}),"."]}),e.jsx("h2",{children:"Interaction states"}),e.jsxs("p",{children:["Hover and pressed previews use the same paint as pointer interactions. Secondary darkens on hover. Tertiary (Outline) has a soft resting border that darkens on hover and gains a light tinted fill. Ghost uses the same hover tint. Pressed deepens the tint. Keyboard focus adds its own indicator. ",e.jsx("code",{children:"disabled"})," prevents activation. Set"," ",e.jsx("code",{children:"loading"})," to show a spinner and keep the action name."]}),e.jsx("h2",{children:"API reference"}),e.jsx(ne,{})]})}const Ue={title:"Components/Triggers/Button",id:"ui-button",component:n,parameters:{layout:"centered",controls:{include:["Intent","Emphasis","Shape","Fill","Glyph size","Glyph tone","Action name","Size","Content","State","Indicator","asChild"]},docs:{page:be,description:{component:"Six intents and four levels of emphasis for Proxy actions, with labeled and icon-only sizes."}}},tags:["autodocs"],args:{onClick:he()},render:({label:a,icon:t="none",iconOnly:i=!1,size:c,previewState:s="default",children:W,disabled:$,loading:K,...d})=>{const _=c==="xxsmall"||t==="only"||i||d.shape==="circle",V=a?.trim()||d["aria-label"]||"Add Recipe",Y=$||K||s==="disabled"||s==="loading",Z=_?W??e.jsx(o,{"aria-hidden":"true"}):e.jsxs(e.Fragment,{children:[t==="leading"&&e.jsx(o,{"aria-hidden":"true"}),W??V,t==="trailing"&&e.jsx(o,{"aria-hidden":"true"})]});return e.jsx(n,{...d,...ce(c,_),disabled:$||s==="disabled",loading:K||s==="loading","data-preview-state":s==="hover"||s==="pressed"?s:void 0,"aria-label":_?V:d["aria-label"],children:d.asChild?e.jsx("a",{href:"#button-family-example","aria-disabled":Y||void 0,tabIndex:Y?-1:void 0,onClick:ee=>ee.preventDefault(),children:Z}):Z})},argTypes:{intent:{name:"Intent",control:{type:"select",labels:le},options:oe},emphasis:{name:"Emphasis",control:{type:"inline-radio",labels:se},options:re},shape:{name:"Shape",control:"inline-radio",options:["default","circle"],description:"Circle applies to icon-only controls at every supported size."},fill:{name:"Fill",control:"inline-radio",if:{arg:"intent",eq:"proxy-ai"},options:["default","solid"],description:"Solid teal is available on primary ProxyAI buttons; default keeps the current palette."},iconSize:{name:"Glyph size",control:"inline-radio",options:["default","medium","large"],description:"Default follows control size; medium is 20px and large is 24px."},iconTone:{name:"Glyph tone",control:"inline-radio",options:["default","action"],description:"Action applies neutral action ink to glyphs without changing label or fill."},label:{name:"Action name",control:"text"},size:{name:"Size",control:{type:"select",labels:q},options:T,description:"XXSmall is icon-only. XSmall through Large work with either content type."},icon:{name:"Content",control:{type:"select",labels:ie},options:["none","leading","trailing","only"],if:{arg:"size",neq:"xxsmall"}},previewState:{name:"State",control:{type:"select",labels:te},options:Q,description:"Hover and pressed use the pointer styles. Disabled and loading use the Button props."},indicator:{name:"Indicator",control:{type:"select",labels:{false:"None",true:"Dot",1:"1",12:"12","99+":"99+"}},options:[!1,1,12,"99+",!0],description:"Decorative shared Feedback Indicator; describe its meaning in the action name."},children:{control:!1},variant:{control:!1,description:"Compatibility appearance for existing callers."},asChild:{control:"boolean",description:"Render the child element directly, preserving its semantics and handlers."},disabled:{control:"boolean",description:"Whether the button is disabled"}}},m={args:{label:"Add Recipe",intent:"action",emphasis:"primary",size:"regular",icon:"leading",previewState:"default",disabled:!1},play:async({argTypes:a,parameters:t})=>{const i=ge(a,t.controls?.include);await r(Object.keys(i??{}).sort()).toEqual(["asChild","emphasis","fill","icon","iconSize","iconTone","indicator","intent","label","previewState","shape","size"])}},h={args:{children:"Button",variant:"default"}},g={args:{children:"Delete",variant:"destructive"}},b={args:{children:"Outline",variant:"outline"}},y={args:{children:"Secondary",variant:"secondary"}},x={args:{children:"Ghost",variant:"ghost"}},v={args:{children:"Link",variant:"link"}},f={args:{children:"Small",size:"small"}},S={args:{children:"Large",size:"large"}},j={args:{size:"regular",icon:"only",children:e.jsx(U,{"aria-hidden":"true",className:"pf-story-icon"}),"aria-label":"Send email"}},B={args:{children:e.jsxs(e.Fragment,{children:[e.jsx(U,{className:"pf-story-button-leading-icon"})," Login with Email"]})}},w={args:{children:e.jsxs(e.Fragment,{children:["Continue ",e.jsx(U,{className:"pf-story-button-trailing-icon"})]})}},A={args:{children:"Disabled",disabled:!0}},z={args:{label:"Please wait",loading:!0}},k={render:()=>e.jsxs("div",{className:"pf-story-button-variants",children:[e.jsxs("div",{className:"pf-story-wrapping-actions",children:[e.jsx(n,{variant:"default",children:"Default"}),e.jsx(n,{variant:"destructive",children:"Destructive"}),e.jsx(n,{variant:"outline",children:"Outline"}),e.jsx(n,{variant:"secondary",children:"Secondary"}),e.jsx(n,{variant:"ghost",children:"Ghost"}),e.jsx(n,{variant:"link",children:"Link"}),e.jsx(n,{variant:"ai",children:"AI"}),e.jsx(n,{variant:"gradient-purple",children:"Purple"}),e.jsx(n,{variant:"gradient-amber",children:"Amber"})]}),e.jsxs("div",{className:"pf-story-wrapping-actions",children:[de.map(a=>e.jsx(n,{size:a,children:q[a]},a)),T.map(a=>e.jsx(n,{size:a,iconOnly:!0,"aria-label":`Add recipe, ${q[a]}`,children:e.jsx(o,{"aria-hidden":"true"})},a))]})]})},C={name:"XXSmall icon action",args:{variant:"ghost",size:"xxsmall",iconOnly:!0,icon:"only",label:"Remove recipe",children:e.jsx(M,{"aria-hidden":"true"})},play:async({canvasElement:a,args:t})=>{const i=l(a).getByRole("button",{name:"Remove recipe"});i.focus(),await r(i).toHaveFocus(),await u.keyboard("{Enter}"),await r(t.onClick).toHaveBeenCalled()}},I={name:"XSmall icon action",args:{variant:"ghost",size:"xsmall",icon:"only",label:"Unlink document",children:e.jsx(M,{"aria-hidden":"true"}),type:"button"},play:async({canvasElement:a,args:t})=>{const i=l(a).getByRole("button",{name:"Unlink document"});i.focus(),await r(i).toHaveFocus(),await u.keyboard("{Enter}"),await r(t.onClick).toHaveBeenCalled()}},E={args:{variant:"outline",size:"large",icon:"only",label:"Close panel",children:e.jsx(M,{"aria-hidden":"true"}),type:"button"},play:async({canvasElement:a,args:t})=>{const i=l(a).getByRole("button",{name:"Close panel"});i.focus(),await r(i).toHaveFocus(),await u.keyboard(" "),await r(t.onClick).toHaveBeenCalled()}},O={args:{label:"Create with AI",variant:"ai",icon:"leading"},play:async({canvasElement:a,args:t})=>{const i=l(a).getByRole("button",{name:"Create with AI"});i.focus(),await r(i).toHaveFocus(),await u.keyboard("{Enter}"),await r(t.onClick).toHaveBeenCalledOnce()}},L={name:"AI menu action",args:{label:"Proxy AI",variant:"ai",icon:"trailing"}},P={render:()=>e.jsxs("div",{className:"pf-story-button-variant-grid",children:[e.jsx(X,{gradient:"agentic",children:"Agentic adapter"}),e.jsx(X,{gradient:"purple",children:"Purple adapter"}),e.jsx(X,{gradient:"amber",children:"Amber adapter"}),e.jsx(n,{variant:"ai",children:"Formula AI action"})]})},R={render:()=>e.jsxs("div",{className:"pf-story-button-size-grid",children:[e.jsxs(n,{variant:"ai",children:[e.jsx(J,{"aria-hidden":"true"}),"Generate"]}),e.jsx(n,{variant:"ai",disabled:!0,children:"Unavailable"}),e.jsx(n,{intent:"proxy-ai",emphasis:"primary",loading:!0,children:"Generating"}),e.jsx(n,{variant:"ai",disabled:!0,children:"Formula AI unavailable"}),e.jsx(n,{variant:"ai",size:"regular",iconOnly:!0,"aria-label":"Generate suggestion",children:e.jsx(J,{"aria-hidden":"true"})})]})},G={render:()=>e.jsxs("figure",{className:"pf-story-spacious-stack",children:[e.jsxs(n,{intent:"action",emphasis:"primary",indicator:1,"data-button-part":"root",children:[e.jsx("span",{"data-button-part":"leading-icon",children:e.jsx(o,{"aria-hidden":"true"})}),e.jsx("span",{"data-button-part":"label",children:"Add Recipe"}),e.jsx("span",{"data-button-part":"trailing-icon",children:e.jsx(ue,{"aria-hidden":"true"})})]}),e.jsx("figcaption",{className:"pf-story-button-guidance",children:e.jsxs("ol",{className:"pf-story-button-guidance-list",children:[e.jsxs("li",{children:[e.jsx("code",{children:'[data-button-part="root"]'}),": native action and focus target."]}),e.jsxs("li",{children:[e.jsx("code",{children:'[data-button-part="leading-icon"]'}),": optional decorative intent icon."]}),e.jsxs("li",{children:[e.jsx("code",{children:'[data-button-part="label"]'}),": visible accessible action name."]}),e.jsxs("li",{children:[e.jsx("code",{children:'[data-button-part="trailing-icon"]'}),": optional cue; the host supplies an actual menu or expansion interaction."]}),e.jsxs("li",{children:[e.jsx("code",{children:'[data-part="indicator"]'}),": optional Feedback Indicator; Button owns placement and the host supplies its meaning."]})]})})]})},D={args:{label:"Filters, 3 applied",size:"small",emphasis:"ghost",icon:"only",indicator:3},play:async({canvasElement:a,args:t})=>{const c=l(a).getByRole("button",{name:"Filters, 3 applied"});await r(c.querySelector(".pf-button__indicator")).toHaveTextContent("3"),await r(c.querySelector(".pf-button__indicator")).toHaveAttribute("aria-hidden","true"),await u.click(c),await r(t.onClick).toHaveBeenCalled()}},F={args:{label:"Open recipes",variant:"ai",asChild:!0,icon:"leading"},play:async({canvasElement:a})=>{const t=l(a);await r(t.getByRole("link",{name:"Open recipes"})).toHaveAttribute("href","#button-family-example"),await r(t.queryByRole("button")).not.toBeInTheDocument()}},p={render:()=>e.jsx("div",{className:"pf-story-button-size-grid",children:T.map(a=>e.jsx(n,{type:"button",size:a,iconOnly:!0,shape:"circle",emphasis:"tertiary","aria-label":`Add recipe ${a}`,children:e.jsx(o,{"aria-hidden":"true"})},a))}),play:async({canvasElement:a})=>{const t=l(a);await Promise.all(T.map(i=>r(t.getByRole("button",{name:`Add recipe ${i}`})).toHaveAttribute("data-shape","circle")))}},N={args:{intent:"proxy-ai",emphasis:"primary",fill:"solid",shape:"circle",size:"small",icon:"only",iconSize:"large",label:"Send message"}},H={render:()=>e.jsx("div",{className:"pf-story-button-size-grid",children:Q.map(a=>e.jsx(n,{type:"button",intent:"proxy-ai",emphasis:"primary",fill:"solid",shape:"circle",size:"small",iconOnly:!0,iconSize:a==="loading"?"medium":"large",disabled:a==="disabled",loading:a==="loading","data-preview-state":a==="hover"||a==="pressed"?a:void 0,"aria-label":`Send message ${a}`,children:e.jsx(o,{"aria-hidden":"true"})},a))})};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Add Recipe",
    intent: "action",
    emphasis: "primary",
    size: "regular",
    icon: "leading",
    previewState: "default",
    disabled: false
  },
  play: async ({
    argTypes,
    parameters
  }) => {
    // Storybook filters on display names, then its docs controls bind the surviving argument keys.
    const controls = filterArgTypes(argTypes, parameters.controls?.include);
    await expect(Object.keys(controls ?? {}).sort()).toEqual(["asChild", "emphasis", "fill", "icon", "iconSize", "iconTone", "indicator", "intent", "label", "previewState", "shape", "size"]);
  }
}`,...m.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Button",
    variant: "default"
  }
}`,...h.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Delete",
    variant: "destructive"
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Outline",
    variant: "outline"
  }
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Secondary",
    variant: "secondary"
  }
}`,...y.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Ghost",
    variant: "ghost"
  }
}`,...x.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Link",
    variant: "link"
  }
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Small",
    size: "small"
  }
}`,...f.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Large",
    size: "large"
  }
}`,...S.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    size: "regular",
    icon: "only",
    children: <Mail aria-hidden="true" className="pf-story-icon" />,
    "aria-label": "Send email"
  }
}`,...j.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <Mail className="pf-story-button-leading-icon" /> Login with Email
      </>
  }
}`,...B.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        Continue <Mail className="pf-story-button-trailing-icon" />
      </>
  }
}`,...w.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Disabled",
    disabled: true
  }
}`,...A.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Please wait",
    loading: true
  }
}`,...z.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-story-button-variants">
      <div className="pf-story-wrapping-actions">
        <Button variant="default">Default</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
        <Button variant="ai">AI</Button>
        <Button variant="gradient-purple">Purple</Button>
        <Button variant="gradient-amber">Amber</Button>
      </div>
      <div className="pf-story-wrapping-actions">
        {labeledButtonSizes.map(size => <Button key={size} size={size}>
            {buttonSizeLabels[size]}
          </Button>)}
        {buttonSizes.map(size => <Button key={size} size={size} iconOnly aria-label={\`Add recipe, \${buttonSizeLabels[size]}\`}>
            <Plus aria-hidden="true" />
          </Button>)}
      </div>
    </div>
}`,...k.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "XXSmall icon action",
  args: {
    variant: "ghost",
    size: "xxsmall",
    iconOnly: true,
    icon: "only",
    label: "Remove recipe",
    children: <X aria-hidden="true" />
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const button = within(canvasElement).getByRole("button", {
      name: "Remove recipe"
    });
    button.focus();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalled();
  }
}`,...C.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "XSmall icon action",
  args: {
    variant: "ghost",
    size: "xsmall",
    icon: "only",
    label: "Unlink document",
    children: <X aria-hidden="true" />,
    type: "button"
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const button = within(canvasElement).getByRole("button", {
      name: "Unlink document"
    });
    button.focus();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalled();
  }
}`,...I.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "outline",
    size: "large",
    icon: "only",
    label: "Close panel",
    children: <X aria-hidden="true" />,
    type: "button"
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const button = within(canvasElement).getByRole("button", {
      name: "Close panel"
    });
    button.focus();
    await expect(button).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(args.onClick).toHaveBeenCalled();
  }
}`,...E.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Create with AI",
    variant: "ai",
    icon: "leading"
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const button = within(canvasElement).getByRole("button", {
      name: "Create with AI"
    });
    button.focus();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledOnce();
  }
}`,...O.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  // Keep the existing deep link while documenting the single canonical AI style.
  name: "AI menu action",
  args: {
    label: "Proxy AI",
    variant: "ai",
    icon: "trailing"
  }
}`,...L.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-story-button-variant-grid">
      <GradientButton gradient="agentic">Agentic adapter</GradientButton>
      <GradientButton gradient="purple">Purple adapter</GradientButton>
      <GradientButton gradient="amber">Amber adapter</GradientButton>
      <Button variant="ai">Formula AI action</Button>
    </div>
}`,...P.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-story-button-size-grid">
      <Button variant="ai">
        <Sparkles aria-hidden="true" />
        Generate
      </Button>
      <Button variant="ai" disabled>
        Unavailable
      </Button>
      <Button intent="proxy-ai" emphasis="primary" loading>
        Generating
      </Button>
      <Button variant="ai" disabled>
        Formula AI unavailable
      </Button>
      <Button variant="ai" size="regular" iconOnly aria-label="Generate suggestion">
        <Sparkles aria-hidden="true" />
      </Button>
    </div>
}`,...R.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => <figure className="pf-story-spacious-stack">
      <Button intent="action" emphasis="primary" indicator={1} data-button-part="root">
        <span data-button-part="leading-icon">
          <Plus aria-hidden="true" />
        </span>
        <span data-button-part="label">Add Recipe</span>
        <span data-button-part="trailing-icon">
          <ChevronDown aria-hidden="true" />
        </span>
      </Button>
      <figcaption className="pf-story-button-guidance">
        <ol className="pf-story-button-guidance-list">
          <li>
            <code>[data-button-part="root"]</code>: native action and focus
            target.
          </li>
          <li>
            <code>[data-button-part="leading-icon"]</code>: optional decorative
            intent icon.
          </li>
          <li>
            <code>[data-button-part="label"]</code>: visible accessible action
            name.
          </li>
          <li>
            <code>[data-button-part="trailing-icon"]</code>: optional cue; the
            host supplies an actual menu or expansion interaction.
          </li>
          <li>
            <code>[data-part="indicator"]</code>: optional Feedback Indicator;
            Button owns placement and the host supplies its meaning.
          </li>
        </ol>
      </figcaption>
    </figure>
}`,...G.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Filters, 3 applied",
    size: "small",
    emphasis: "ghost",
    icon: "only",
    indicator: 3
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", {
      name: "Filters, 3 applied"
    });
    await expect(button.querySelector(".pf-button__indicator")).toHaveTextContent("3");
    await expect(button.querySelector(".pf-button__indicator")).toHaveAttribute("aria-hidden", "true");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalled();
  }
}`,...D.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Open recipes",
    variant: "ai",
    asChild: true,
    icon: "leading"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("link", {
      name: "Open recipes"
    })).toHaveAttribute("href", "#button-family-example");
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  }
}`,...F.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-story-button-size-grid">
      {buttonSizes.map(size => <Button key={size} type="button" size={size} iconOnly shape="circle" emphasis="tertiary" aria-label={\`Add recipe \${size}\`}>
          <Plus aria-hidden="true" />
        </Button>)}
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await Promise.all(buttonSizes.map(size => expect(canvas.getByRole("button", {
      name: \`Add recipe \${size}\`
    })).toHaveAttribute("data-shape", "circle")));
  }
}`,...p.parameters?.docs?.source},description:{story:"The same public circle shape across all six icon-only control sizes.",...p.parameters?.docs?.description}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    intent: "proxy-ai",
    emphasis: "primary",
    fill: "solid",
    shape: "circle",
    size: "small",
    icon: "only",
    iconSize: "large",
    label: "Send message"
  }
}`,...N.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-story-button-size-grid">
      {buttonStates.map(state => <Button key={state} type="button" intent="proxy-ai" emphasis="primary" fill="solid" shape="circle" size="small" iconOnly iconSize={state === "loading" ? "medium" : "large"} disabled={state === "disabled"} loading={state === "loading"} data-preview-state={state === "hover" || state === "pressed" ? state : undefined} aria-label={\`Send message \${state}\`}>
          <Plus aria-hidden="true" />
        </Button>)}
    </div>
}`,...H.parameters?.docs?.source}}};const We=["Playground","Default","Destructive","Outline","Secondary","Ghost","Link","Small","Large","Icon","WithIconLeft","WithIconRight","Disabled","Loading","AllVariants","CompactIconAction","MediumIconAction","LargeIconAction","AiAction","AiMint","GradientCompatibility","AiStates","Anatomy","WithIndicator","AsLink","CircularActions","SolidProxyAI","SolidProxyAIStates"];export{O as AiAction,L as AiMint,R as AiStates,k as AllVariants,G as Anatomy,F as AsLink,p as CircularActions,C as CompactIconAction,h as Default,g as Destructive,A as Disabled,x as Ghost,P as GradientCompatibility,j as Icon,S as Large,E as LargeIconAction,v as Link,z as Loading,I as MediumIconAction,b as Outline,m as Playground,y as Secondary,f as Small,N as SolidProxyAI,H as SolidProxyAIStates,B as WithIconLeft,w as WithIconRight,D as WithIndicator,We as __namedExportsOrder,Ue as default};
