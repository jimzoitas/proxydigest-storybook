import{j as e}from"./iframe-CzpW173f.js";import{c as h}from"./cn-M6QGW1UD.js";import{T as c}from"./text-D80iATG7.js";import{S as m}from"./separator-DF2lDL8i.js";import{B as l}from"./button-CeIhgO_2.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./useRender-BIMEW8xC.js";import"./useRenderElement-CDFnWESz.js";import"./Separator-V8UObAmc.js";import"./indicator-DjDEXIaK.js";import"./Button-DqNVzJn-.js";import"./useButton-C0VOfb7x.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DINw2wbv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Djy9giSK.js";import"./createLucideIcon-Dkh4xIlP.js";function g({title:a,description:t,actions:p,footer:d,className:x,...f}){return e.jsx("div",{className:h("pf-landing-layout",x),...f,children:e.jsx("div",{className:"pf-landing-layout__slot",children:e.jsxs("div",{className:"pf-landing-layout__frame",children:[e.jsxs("div",{className:"pf-landing-layout__content",children:[e.jsx(c,{variant:"title",render:e.jsx("h1",{}),className:"pf-landing-layout__title",children:a}),e.jsx(c,{variant:"body",className:"pf-landing-layout__description",children:t})]}),p&&e.jsx("div",{className:"pf-landing-layout__actions",children:p}),d&&e.jsx("div",{className:"pf-landing-layout__footer",children:e.jsxs("div",{className:"pf-landing-layout__separator",children:[e.jsx(m,{className:"pf-landing-layout__rule"}),e.jsx(c,{variant:"body",className:"pf-landing-layout__footer-text",children:d}),e.jsx(m,{className:"pf-landing-layout__rule"})]})})]})})})}g.__docgenInfo={description:"The page shell for a feature's landing screen: centred title and copy, actions, then an optional footer note.",methods:[],displayName:"LandingLayout",props:{title:{required:!0,tsType:{name:"string"},description:"The page's `<h1>`."},description:{required:!0,tsType:{name:"string"},description:""},actions:{required:!1,tsType:{name:"ReactNode"},description:"Buttons centred below the copy, e.g. `<Button>`s."},footer:{required:!1,tsType:{name:"string"},description:'A short note between two rules at the bottom, e.g. "Early access".'}}};const{expect:u,fn:v,userEvent:_,within:j}=__STORYBOOK_MODULE_TEST__,y=v(),w=e.jsxs(e.Fragment,{children:[e.jsx(l,{emphasis:"primary",size:"small",onClick:y,children:"Open local example"}),e.jsx(l,{emphasis:"secondary",size:"small",disabled:!0,children:"Unavailable example"})]}),b=e.jsx(l,{emphasis:"secondary",size:"small",children:"Learn more"}),F={title:"Design System Package/Layouts/LandingLayout",component:g,parameters:{layout:"fullscreen",controls:{include:["title","description","actions","footer"]}},args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",actions:"explicit"},argTypes:{title:{control:"text"},description:{control:"text"},footer:{control:"text"},actions:{control:"inline-radio",options:["none","explicit","learnMore"],mapping:{none:void 0,explicit:w,learnMore:b}}},decorators:[a=>e.jsx("div",{className:"pf-landing-layout-story-frame",children:e.jsx(a,{})})]},o={},r={play:async({canvasElement:a})=>{const t=j(a);await _.click(t.getByRole("button",{name:"Open local example"})),await u(y).toHaveBeenCalled(),await u(t.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},s={args:{actions:"learnMore",footer:"Early access"}},n={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},i={args:{actions:"explicit",footer:"Early access features are available to everyone in this workspace."},decorators:[a=>e.jsx("div",{className:"pf-landing-layout-story-narrow",children:e.jsx(a,{})})]};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open local example"
    }));
    await expect(onOpen).toHaveBeenCalled();
    await expect(canvas.getByRole("button", {
      name: "Unavailable example"
    })).toBeDisabled();
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    actions: "learnMore",
    footer: "Early access"
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Develop and compare a complete collection of product concepts",
    description: "This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    actions: "explicit",
    footer: "Early access features are available to everyone in this workspace."
  },
  decorators: [Story => <div className="pf-landing-layout-story-narrow">
        <Story />
      </div>]
}`,...i.parameters?.docs?.source}}};const I=["Playground","ExplicitActions","EarlyAccessPlaceholder","LongCopy","Narrow"];export{s as EarlyAccessPlaceholder,r as ExplicitActions,n as LongCopy,i as Narrow,o as Playground,I as __namedExportsOrder,F as default};
