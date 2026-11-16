import{j as e}from"./iframe-CNrmOxUU.js";import{D as d,a as h,b as x,c as f,d as w,e as y,f as b,g as m}from"./dialog-C48ISP_I.js";import{B as s}from"./button-DCLvV-6D.js";import{I as D}from"./input-D0WTQGcE.js";import{L as E}from"./label-C0H0vs4m.js";import{D as v}from"./catalog.examples-eO6wUhzd.js";import"./preload-helper-PPVm8Dsz.js";import"./overlay-dialog-D9Z2ASxw.js";import"./Indicator-Dxr9oOG7.js";import"./loader-circle-CY8Ux3nL.js";import"./textarea-2pjUj096.js";import"./checkbox-CNPoe955.js";import"./minus-BtIINb55.js";import"./radio-group-DCl_1TuQ.js";import"./circle-Dsy9hFyy.js";import"./slider-Cu4YxG0Z.js";import"./stringifyLocale-BMPUsiav.js";import"./card-DyQFYPXv.js";import"./badge-Dkeo1nUP.js";import"./alert-DmESaPde.js";import"./avatar-BF8x4I50.js";import"./separator-CY0axqhH.js";import"./Separator-CZGwFj8V.js";import"./skeleton-15SZqd6J.js";import"./progress-wHWw1xWW.js";import"./tabs-CoSfMWRI.js";import"./accordion-CALr-DYO.js";import"./accordion-_PUOocUf.js";import"./useCollapsiblePanel-BLgqIzxM.js";import"./collapsible-DLvPSKvr.js";import"./sheet-BArGBHME.js";import"./alert-dialog-c3YT2Ewq.js";import"./hover-card-Bnq_U3OD.js";import"./dropdown-menu-BY4BlVki.js";import"./menu-CpdC5Mol.js";import"./chevron-right-DuVoHRiK.js";import"./context-menu-hk1LNUHk.js";import"./calendar-DC9jsri-.js";import"./chevron-left-Bz-2x9ti.js";import"./resizable-C2FjG4-0.js";import"./use-mobile-aXhyYgQ4.js";import"./grip-vertical-D7TV5BqO.js";import"./table-DPZwEaGi.js";import"./search-field-Bjw0_0dO.js";import"./index.module-C6D1NF8y.js";const{expect:p,userEvent:g,within:a}=__STORYBOOK_MODULE_TEST__,he={title:"Components/Surfaces/Dialog",component:d,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["defaultOpen","modal","size"]},docs:{description:{component:"A focused modal task. defaultOpen initializes state; open/onOpenChange allows host control. modal controls Base UI isolation; nonmodal content keeps the page accessible and omits the modal backdrop. DialogContent size=wide selects the shared 42rem content width used for saving ideas and notes; default keeps the existing width. Width does not change focus, dismissal or form behavior. Compose an accessible Title and Description; host callbacks own saving and cancellation. It overlays content and is not the push-filter pattern."}}},render:({size:t,...o})=>e.jsxs(d,{...o,children:[e.jsx(h,{asChild:!0,children:e.jsx(s,{children:"Edit recipe"})}),e.jsxs(x,{size:t,children:[e.jsxs(f,{children:[e.jsx(w,{children:"Edit recipe"}),e.jsx(y,{children:"Changes remain local in this specimen."})]}),e.jsx(E,{htmlFor:"family-dialog-name",children:"Name"}),e.jsx(D,{id:"family-dialog-name",defaultValue:"Oat drink"}),e.jsxs(b,{children:[e.jsx(m,{asChild:!0,children:e.jsx(s,{variant:"outline",children:"Cancel"})}),e.jsx(m,{asChild:!0,children:e.jsx(s,{children:"Save"})})]})]})]},String(o.defaultOpen)),args:{defaultOpen:!1,modal:!0,size:"default"},argTypes:{defaultOpen:{control:"boolean"},modal:{control:"boolean"},size:{control:"inline-radio",options:["default","wide"],description:"DialogContent width; the root's modal and open state are unchanged."}}},i={},n={...v},r={args:{size:"wide"},play:async({canvasElement:t})=>{const o=a(t),u=a(t.ownerDocument.body),l=o.getByRole("button",{name:"Edit recipe"});await g.click(l);const c=await u.findByRole("dialog",{name:"Edit recipe"});await p(a(c).getByRole("textbox",{name:"Name"})).toHaveValue("Oat drink"),await g.click(a(c).getByRole("button",{name:"Cancel"})),await p(l).toHaveFocus()}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
