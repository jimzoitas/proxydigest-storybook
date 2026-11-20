import{j as e}from"./iframe-Dl1lDpzy.js";import{D as d,a as h,b as x,c as f,d as w,e as y,f as b,g as m}from"./dialog-Bc3pQdT_.js";import{B as s}from"./button-BSELBa7P.js";import{I as D}from"./input-C8Jgleae.js";import{L as E}from"./label-BP-CyVRA.js";import{D as v}from"./catalog.examples-Nul9UNSY.js";import"./preload-helper-PPVm8Dsz.js";import"./overlay-dialog-BFwsuOBu.js";import"./Indicator-B4a0lBmn.js";import"./loader-circle-Nde9cJwr.js";import"./textarea-rhsJmV8-.js";import"./checkbox-DoW35lTr.js";import"./minus-D8gY9Q7x.js";import"./radio-group-EazDPLGI.js";import"./circle-CDbQ0yTh.js";import"./slider--VDGeyoz.js";import"./stringifyLocale-BMPUsiav.js";import"./card-DVqCrqZF.js";import"./badge-C_gh9Fxq.js";import"./alert-BRRv5eCp.js";import"./avatar-B4aLOOGx.js";import"./separator-B86NkOt7.js";import"./Separator-DTHddR52.js";import"./skeleton-Bv6B6lMS.js";import"./progress-DyqGmlHj.js";import"./tabs-BOvK65xF.js";import"./accordion-Xj1014La.js";import"./accordion-DObkRNFr.js";import"./useCollapsiblePanel-B_jgOLxt.js";import"./collapsible-xn5OXJtJ.js";import"./sheet-BXvHeCVK.js";import"./alert-dialog-y_SZWPbJ.js";import"./hover-card-BEzW9itM.js";import"./dropdown-menu-lQucYkwu.js";import"./menu-dmM5Em3E.js";import"./chevron-right-BoGOSJYF.js";import"./context-menu-CcIrk2OC.js";import"./calendar-BhytOQZY.js";import"./chevron-left-Bqqyj8Pi.js";import"./resizable-B_NVzpQl.js";import"./use-mobile-9rIIVi9O.js";import"./grip-vertical-Cp8YKylH.js";import"./table-BqZG1QJT.js";import"./search-field-ezvuKQT2.js";import"./index.module-CdUWkv7M.js";const{expect:p,userEvent:g,within:a}=__STORYBOOK_MODULE_TEST__,he={title:"Components/Surfaces/Dialog",component:d,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["defaultOpen","modal","size"]},docs:{description:{component:"A focused modal task. defaultOpen initializes state; open/onOpenChange allows host control. modal controls Base UI isolation; nonmodal content keeps the page accessible and omits the modal backdrop. DialogContent size=wide selects the shared 42rem content width used for saving ideas and notes; default keeps the existing width. Width does not change focus, dismissal or form behavior. Compose an accessible Title and Description; host callbacks own saving and cancellation. It overlays content and is not the push-filter pattern."}}},render:({size:t,...o})=>e.jsxs(d,{...o,children:[e.jsx(h,{asChild:!0,children:e.jsx(s,{children:"Edit recipe"})}),e.jsxs(x,{size:t,children:[e.jsxs(f,{children:[e.jsx(w,{children:"Edit recipe"}),e.jsx(y,{children:"Changes remain local in this specimen."})]}),e.jsx(E,{htmlFor:"family-dialog-name",children:"Name"}),e.jsx(D,{id:"family-dialog-name",defaultValue:"Oat drink"}),e.jsxs(b,{children:[e.jsx(m,{asChild:!0,children:e.jsx(s,{variant:"outline",children:"Cancel"})}),e.jsx(m,{asChild:!0,children:e.jsx(s,{children:"Save"})})]})]})]},String(o.defaultOpen)),args:{defaultOpen:!1,modal:!0,size:"default"},argTypes:{defaultOpen:{control:"boolean"},modal:{control:"boolean"},size:{control:"inline-radio",options:["default","wide"],description:"DialogContent width; the root's modal and open state are unchanged."}}},i={},n={...v},r={args:{size:"wide"},play:async({canvasElement:t})=>{const o=a(t),u=a(t.ownerDocument.body),l=o.getByRole("button",{name:"Edit recipe"});await g.click(l);const c=await u.findByRole("dialog",{name:"Edit recipe"});await p(a(c).getByRole("textbox",{name:"Name"})).toHaveValue("Oat drink"),await g.click(a(c).getByRole("button",{name:"Cancel"})),await p(l).toHaveFocus()}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
