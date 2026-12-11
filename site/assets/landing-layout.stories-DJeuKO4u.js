import{j as e}from"./iframe-bx1BQzm6.js";import{L as h}from"./landing-layout-CPyK5izN.js";import{B as p}from"./button-Dte70y47.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-B-7qnwAZ.js";import"./useRender-DbXroS5Q.js";import"./useRenderElement-D0oljFZp.js";import"./separator-MB3jBvIB.js";import"./Separator-Cno-y6rQ.js";import"./indicator-Drxyi4MV.js";import"./Button-Cba2JScv.js";import"./useButton-Ba9Czrrh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-9pcHsK5O.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DmzFjDHV.js";import"./createLucideIcon-B-QvU1tI.js";const{expect:l,fn:w,userEvent:B,within:g}=__STORYBOOK_MODULE_TEST__,y=w(),S=e.jsxs(e.Fragment,{children:[e.jsx(p,{emphasis:"primary",size:"small",onClick:y,children:"Open local example"}),e.jsx(p,{emphasis:"secondary",size:"small",disabled:!0,children:"Unavailable example"})]}),E=e.jsx(p,{emphasis:"secondary",size:"small",children:"Learn more"}),K={title:"Design System Package/Layouts/LandingLayout",component:h,parameters:{layout:"fullscreen",controls:{include:["title","description","actions","actionSpacing","footer"]}},args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",actions:"explicit",actionSpacing:"default"},argTypes:{title:{control:"text"},description:{control:"text"},footer:{control:"text"},actionSpacing:{control:"inline-radio",options:["default","compact"]},actions:{control:"inline-radio",options:["none","explicit","learnMore"],mapping:{none:void 0,explicit:S,learnMore:E}}},decorators:[t=>e.jsx("div",{className:"pf-landing-layout-story-frame",children:e.jsx(t,{})})]},a={},n={play:async({canvasElement:t})=>{const o=g(t);await B.click(o.getByRole("button",{name:"Open local example"})),await l(y).toHaveBeenCalled(),await l(o.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},c={args:{actionSpacing:"compact"},play:async({canvasElement:t,args:o})=>{const m=g(t),x=m.getByText(o.description),d=m.getByRole("button",{name:"Open local example"});await l(d.closest("[data-action-spacing=compact]")).not.toBeNull();const u=d.getBoundingClientRect();if(u.height>0){const v=getComputedStyle(t.ownerDocument.documentElement).fontSize,f=u.top-x.getBoundingClientRect().bottom;await l(f).toBeCloseTo(2*parseFloat(v),0)}}},r={args:{actions:"learnMore",footer:"Early access"}},s={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},i={args:{actions:"explicit",footer:"Early access features are available to everyone in this workspace."},decorators:[t=>e.jsx("div",{className:"pf-landing-layout-story-narrow",children:e.jsx(t,{})})]};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    actionSpacing: "compact"
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const description = canvas.getByText(args.description);
    const action = canvas.getByRole("button", {
      name: "Open local example"
    });
    await expect(action.closest("[data-action-spacing=compact]")).not.toBeNull();
    const actionRect = action.getBoundingClientRect();
    if (actionRect.height > 0) {
      const rootFontSize = getComputedStyle(canvasElement.ownerDocument.documentElement).fontSize;
      const gap = actionRect.top - description.getBoundingClientRect().bottom;
      await expect(gap).toBeCloseTo(2 * parseFloat(rootFontSize), 0);
    }
  }
}`,...c.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    actions: "learnMore",
    footer: "Early access"
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Develop and compare a complete collection of product concepts",
    description: "This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    actions: "explicit",
    footer: "Early access features are available to everyone in this workspace."
  },
  decorators: [Story => <div className="pf-landing-layout-story-narrow">
        <Story />
      </div>]
}`,...i.parameters?.docs?.source}}};const Y=["Playground","ExplicitActions","CompactActions","EarlyAccessPlaceholder","LongCopy","Narrow"];export{c as CompactActions,r as EarlyAccessPlaceholder,n as ExplicitActions,s as LongCopy,i as Narrow,a as Playground,Y as __namedExportsOrder,K as default};
