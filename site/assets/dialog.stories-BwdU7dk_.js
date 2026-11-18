import{j as e}from"./iframe-BPqeFqF_.js";import{D as d,a as h,b as x,c as f,d as w,e as y,f as b,g as m}from"./dialog-C3j1F8hO.js";import{B as s}from"./button-CY8j4oTw.js";import{I as D}from"./input-jo3goDR4.js";import{L as E}from"./label-TsleLH93.js";import{D as v}from"./catalog.examples-DJNq9Tpb.js";import"./preload-helper-PPVm8Dsz.js";import"./overlay-dialog-9d4oFPMz.js";import"./Indicator-D-WhyHdK.js";import"./loader-circle-Di0UvZN9.js";import"./textarea-BRyeuo5x.js";import"./checkbox-N6zN72Sw.js";import"./minus-LBppxXmt.js";import"./radio-group-Hfc2ey6v.js";import"./circle-eENTCEVT.js";import"./slider-KqirshxU.js";import"./stringifyLocale-BMPUsiav.js";import"./card-jpHfd9SG.js";import"./badge-h-1BWkpz.js";import"./alert-BPyV9DXK.js";import"./avatar-CCIuNEdG.js";import"./separator-DG9-XOmg.js";import"./Separator-C-DTjUAn.js";import"./skeleton-Bqtcu_hj.js";import"./progress-DAYpipkI.js";import"./tabs-DLNnBJ8Y.js";import"./accordion-d8bSI3UL.js";import"./accordion-B5M3HWOz.js";import"./useCollapsiblePanel-By72snYP.js";import"./collapsible-Clx_FpOz.js";import"./sheet-DvHAUoAm.js";import"./alert-dialog-BxHi0KtQ.js";import"./hover-card-CyAi-9AY.js";import"./dropdown-menu-dGPn6CNe.js";import"./menu-BoQpY8ab.js";import"./chevron-right-Cjk-HvYK.js";import"./context-menu-1h4EV6w2.js";import"./calendar-DQNPJ0mO.js";import"./chevron-left-BXBACkqQ.js";import"./resizable-Bgg8Q7qz.js";import"./use-mobile-DD1_lPiH.js";import"./grip-vertical-CrMeTnda.js";import"./table-KaLg_9UT.js";import"./search-field-DpJ5Lg1i.js";import"./index.module-LPyEgvGY.js";const{expect:p,userEvent:g,within:a}=__STORYBOOK_MODULE_TEST__,he={title:"Components/Surfaces/Dialog",component:d,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["defaultOpen","modal","size"]},docs:{description:{component:"A focused modal task. defaultOpen initializes state; open/onOpenChange allows host control. modal controls Base UI isolation; nonmodal content keeps the page accessible and omits the modal backdrop. DialogContent size=wide selects the shared 42rem content width used for saving ideas and notes; default keeps the existing width. Width does not change focus, dismissal or form behavior. Compose an accessible Title and Description; host callbacks own saving and cancellation. It overlays content and is not the push-filter pattern."}}},render:({size:t,...o})=>e.jsxs(d,{...o,children:[e.jsx(h,{asChild:!0,children:e.jsx(s,{children:"Edit recipe"})}),e.jsxs(x,{size:t,children:[e.jsxs(f,{children:[e.jsx(w,{children:"Edit recipe"}),e.jsx(y,{children:"Changes remain local in this specimen."})]}),e.jsx(E,{htmlFor:"family-dialog-name",children:"Name"}),e.jsx(D,{id:"family-dialog-name",defaultValue:"Oat drink"}),e.jsxs(b,{children:[e.jsx(m,{asChild:!0,children:e.jsx(s,{variant:"outline",children:"Cancel"})}),e.jsx(m,{asChild:!0,children:e.jsx(s,{children:"Save"})})]})]})]},String(o.defaultOpen)),args:{defaultOpen:!1,modal:!0,size:"default"},argTypes:{defaultOpen:{control:"boolean"},modal:{control:"boolean"},size:{control:"inline-radio",options:["default","wide"],description:"DialogContent width; the root's modal and open state are unchanged."}}},i={},n={...v},r={args:{size:"wide"},play:async({canvasElement:t})=>{const o=a(t),u=a(t.ownerDocument.body),l=o.getByRole("button",{name:"Edit recipe"});await g.click(l);const c=await u.findByRole("dialog",{name:"Edit recipe"});await p(a(c).getByRole("textbox",{name:"Name"})).toHaveValue("Oat drink"),await g.click(a(c).getByRole("button",{name:"Cancel"})),await p(l).toHaveFocus()}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  ...DialogTask
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    size: "wide"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", {
      name: "Edit recipe"
    });
    await userEvent.click(trigger);
    const dialog = await body.findByRole("dialog", {
      name: "Edit recipe"
    });
    await expect(within(dialog).getByRole("textbox", {
      name: "Name"
    })).toHaveValue("Oat drink");
    await userEvent.click(within(dialog).getByRole("button", {
      name: "Cancel"
    }));
    await expect(trigger).toHaveFocus();
  }
}`,...r.parameters?.docs?.source}}};const xe=["Playground","ExistingExample","Wide"];export{n as ExistingExample,i as Playground,r as Wide,xe as __namedExportsOrder,he as default};
