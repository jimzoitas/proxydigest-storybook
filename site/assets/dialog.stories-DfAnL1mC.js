import{j as e}from"./iframe-BUYvqojb.js";import{D as d,a as h,b as x,c as f,d as w,e as y,f as b,g as m}from"./dialog-CUkse23B.js";import{B as s}from"./button-E1P9U0l7.js";import{I as D}from"./input-hpi2s7KK.js";import{L as E}from"./label-D0aty6LX.js";import{D as v}from"./catalog.examples-uC4bdQHe.js";import"./preload-helper-PPVm8Dsz.js";import"./overlay-dialog-DlAH9sob.js";import"./Indicator-s8N6TCvb.js";import"./loader-circle-DGnXu8Am.js";import"./textarea-BfG51GQj.js";import"./checkbox-CUwwtwtS.js";import"./minus-BrWs8s8L.js";import"./radio-group-BKScAL4d.js";import"./circle-BUHAxp54.js";import"./slider-Di4ct-pC.js";import"./stringifyLocale-BMPUsiav.js";import"./card-CZ-gSvQB.js";import"./badge-Cx_pE7N0.js";import"./alert-C8SZpS2s.js";import"./avatar-BpD1WJst.js";import"./separator-Dwk_2pS2.js";import"./Separator-QYl7fCgp.js";import"./skeleton-svpF5_iz.js";import"./progress-D7GcycCn.js";import"./tabs-B3GEtSng.js";import"./accordion-BRDE0EQU.js";import"./accordion-QlntDXNi.js";import"./useCollapsiblePanel-DgktAVh1.js";import"./collapsible-DzpN9VOt.js";import"./sheet-BjvXOhzX.js";import"./alert-dialog-Ce7706rD.js";import"./hover-card-C1imsuhx.js";import"./dropdown-menu-C98lbUqj.js";import"./menu-CRzVkpHX.js";import"./chevron-right-Bp52iU-K.js";import"./context-menu-B1Yg3yLE.js";import"./calendar-DxEYBShg.js";import"./chevron-left-sdWvZwMU.js";import"./resizable-kPIzhQqZ.js";import"./use-mobile-9YnURjwY.js";import"./grip-vertical-DvDEcdFd.js";import"./table-D2RCl6Qv.js";import"./search-field-DJuMOTnx.js";import"./index.module-Qu6aMwLF.js";const{expect:p,userEvent:g,within:a}=__STORYBOOK_MODULE_TEST__,he={title:"Components/Surfaces/Dialog",component:d,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["defaultOpen","modal","size"]},docs:{description:{component:"A focused modal task. defaultOpen initializes state; open/onOpenChange allows host control. modal controls Base UI isolation; nonmodal content keeps the page accessible and omits the modal backdrop. DialogContent size=wide selects the shared 42rem content width used for saving ideas and notes; default keeps the existing width. Width does not change focus, dismissal or form behavior. Compose an accessible Title and Description; host callbacks own saving and cancellation. It overlays content and is not the push-filter pattern."}}},render:({size:t,...o})=>e.jsxs(d,{...o,children:[e.jsx(h,{asChild:!0,children:e.jsx(s,{children:"Edit recipe"})}),e.jsxs(x,{size:t,children:[e.jsxs(f,{children:[e.jsx(w,{children:"Edit recipe"}),e.jsx(y,{children:"Changes remain local in this specimen."})]}),e.jsx(E,{htmlFor:"family-dialog-name",children:"Name"}),e.jsx(D,{id:"family-dialog-name",defaultValue:"Oat drink"}),e.jsxs(b,{children:[e.jsx(m,{asChild:!0,children:e.jsx(s,{variant:"outline",children:"Cancel"})}),e.jsx(m,{asChild:!0,children:e.jsx(s,{children:"Save"})})]})]})]},String(o.defaultOpen)),args:{defaultOpen:!1,modal:!0,size:"default"},argTypes:{defaultOpen:{control:"boolean"},modal:{control:"boolean"},size:{control:"inline-radio",options:["default","wide"],description:"DialogContent width; the root's modal and open state are unchanged."}}},i={},n={...v},r={args:{size:"wide"},play:async({canvasElement:t})=>{const o=a(t),u=a(t.ownerDocument.body),l=o.getByRole("button",{name:"Edit recipe"});await g.click(l);const c=await u.findByRole("dialog",{name:"Edit recipe"});await p(a(c).getByRole("textbox",{name:"Name"})).toHaveValue("Oat drink"),await g.click(a(c).getByRole("button",{name:"Cancel"})),await p(l).toHaveFocus()}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
