import{j as e}from"./iframe-DtSphGVc.js";import{D as d,a as h,b as x,c as f,d as w,e as y,f as b,g as m}from"./dialog-BC8ikXUj.js";import{B as s}from"./button-fZ8R-AvC.js";import{I as D}from"./input-DyU61ZsC.js";import{L as E}from"./label-DGVYlsMJ.js";import{D as v}from"./catalog.examples-DgTkKg0o.js";import"./preload-helper-PPVm8Dsz.js";import"./overlay-dialog-C1iZUqKV.js";import"./Indicator-Bp04mC6S.js";import"./loader-circle-CKvt71yS.js";import"./textarea-BpsJnVJj.js";import"./checkbox-DKGlpd5l.js";import"./minus-BGao5gPV.js";import"./radio-group-CaS_v-G2.js";import"./circle-Vcizducv.js";import"./slider-Dga7srkC.js";import"./stringifyLocale-BMPUsiav.js";import"./card-Cr4V98kL.js";import"./badge-DMHfI2ir.js";import"./alert-BANXDBwS.js";import"./avatar-Pop3EMXF.js";import"./separator-BwdFwkiw.js";import"./Separator-zO4vqkbE.js";import"./skeleton-DVv_kbQS.js";import"./progress-QM9HUDHE.js";import"./tabs-BIq0wmW4.js";import"./accordion-DVah6sD4.js";import"./accordion-DNPPG7Rv.js";import"./useCollapsiblePanel-DXBRTza6.js";import"./collapsible-BSLT47gP.js";import"./sheet-XDjP6Zxs.js";import"./alert-dialog-DsvSV-1c.js";import"./hover-card-NRVlLetE.js";import"./dropdown-menu-A5VXVQeg.js";import"./menu-DdGXGi9E.js";import"./chevron-right-BQGQi5Mt.js";import"./context-menu-CHn8BPMZ.js";import"./calendar-Di89Foh6.js";import"./chevron-left-CEfN2o5r.js";import"./resizable-dSlb91lb.js";import"./use-mobile-1tRm5BE4.js";import"./grip-vertical-RluI_O8_.js";import"./table-CdzGNTCA.js";import"./search-field-DZVst60G.js";import"./index.module-DhLSCc3a.js";const{expect:p,userEvent:g,within:a}=__STORYBOOK_MODULE_TEST__,he={title:"Components/Surfaces/Dialog",component:d,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["defaultOpen","modal","size"]},docs:{description:{component:"A focused modal task. defaultOpen initializes state; open/onOpenChange allows host control. modal controls Base UI isolation; nonmodal content keeps the page accessible and omits the modal backdrop. DialogContent size=wide selects the shared 42rem content width used for saving ideas and notes; default keeps the existing width. Width does not change focus, dismissal or form behavior. Compose an accessible Title and Description; host callbacks own saving and cancellation. It overlays content and is not the push-filter pattern."}}},render:({size:t,...o})=>e.jsxs(d,{...o,children:[e.jsx(h,{asChild:!0,children:e.jsx(s,{children:"Edit recipe"})}),e.jsxs(x,{size:t,children:[e.jsxs(f,{children:[e.jsx(w,{children:"Edit recipe"}),e.jsx(y,{children:"Changes remain local in this specimen."})]}),e.jsx(E,{htmlFor:"family-dialog-name",children:"Name"}),e.jsx(D,{id:"family-dialog-name",defaultValue:"Oat drink"}),e.jsxs(b,{children:[e.jsx(m,{asChild:!0,children:e.jsx(s,{variant:"outline",children:"Cancel"})}),e.jsx(m,{asChild:!0,children:e.jsx(s,{children:"Save"})})]})]})]},String(o.defaultOpen)),args:{defaultOpen:!1,modal:!0,size:"default"},argTypes:{defaultOpen:{control:"boolean"},modal:{control:"boolean"},size:{control:"inline-radio",options:["default","wide"],description:"DialogContent width; the root's modal and open state are unchanged."}}},i={},n={...v},r={args:{size:"wide"},play:async({canvasElement:t})=>{const o=a(t),u=a(t.ownerDocument.body),l=o.getByRole("button",{name:"Edit recipe"});await g.click(l);const c=await u.findByRole("dialog",{name:"Edit recipe"});await p(a(c).getByRole("textbox",{name:"Name"})).toHaveValue("Oat drink"),await g.click(a(c).getByRole("button",{name:"Cancel"})),await p(l).toHaveFocus()}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
