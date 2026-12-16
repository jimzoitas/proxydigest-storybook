import{j as o,r as d}from"./iframe-C0bvcu5-.js";import{T as u}from"./index-IoLumX5j.js";import{L as g}from"./label-D_pcoTv6.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DhNIQ2fG.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CiaNsa5l.js";import"./x-pvhrTLwD.js";import"./createLucideIcon-DMzETc0P.js";import"./useRender-CUmWKEfo.js";import"./useRenderElement-C2gk2x9g.js";import"./search-BWTp9i2R.js";import"./input-BsNoB-3c.js";import"./Input-DbdvMJy6.js";import"./useIsoLayoutEffect-BVewgFmZ.js";import"./useTimeout-CBUbJ5Vp.js";import"./useOnMount-DELtq7Qa.js";import"./useSetFieldFocused-B0xvmruU.js";import"./useBaseUiId-CMEm2ptJ.js";import"./reason-parts-CrEA8qA-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-KnxDNrtE.js";import"./floating-BNEmHnI0.js";import"./check-_xkggLkQ.js";import"./chevron-down-xlZP7CLH.js";import"./useControlled-H2B-rUBO.js";import"./ListboxSeparator-BRYGtTGo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-0_wDsPUn.js";import"./useOpenChangeComplete-Dcs8PMF0.js";import"./index-BsYJxw-U.js";import"./index-DA-P1CVm.js";import"./useAnimationFrame-bVAcItaH.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CKKiWn-K.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-2VbyoRbP.js";import"./with-selector-BGN-894B.js";import"./useTransitionStatus-oLds7LT1.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CsMKhEen.js";import"./getHighlightReason-SDt5WJeX.js";import"./getPseudoElementBounds-ayGkbrX3.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CFAVBtF2.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-e1f8aXsf.js";import"./DirectionContext-cKO4YBU6.js";import"./useTypeahead-D5ZjfKaN.js";import"./CompositeList-BQ-Vqrh-.js";import"./useCompositeListItem-6eQDQR8h.js";import"./useButton-DLSAiVHl.js";import"./inertValue-BShNnttv.js";import"./usePositioner-Dqz-Kduu.js";import"./useAnchoredPopupScrollLock-DzGioaOr.js";import"./useInitialLiveRegionTextMutation-CG0ZOhLA.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("combobox", {
      name: "Tags"
    });
    await userEvent.click(input);
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByRole("option", {
      name: "Summer"
    }));
    await userEvent.type(input, "Winter{Enter}");
    await expect(canvas.getByRole("button", {
      name: "Remove Winter"
    })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", {
      name: "Remove Winter"
    }));
    await expect(canvas.queryByRole("button", {
      name: "Remove Winter"
    })).toBeNull();
  }
}`,...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    value: ["Spring", "Summer"]
  }
}`,...r.parameters?.docs?.source},description:{story:"Stable anatomy fixture independent of interactive playback.",...r.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    value: [],
    suggestions: []
  }
}`,...m.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "borderless"
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    value: ["Spring", "Summer"]
  }
}`,...p.parameters?.docs?.source}}};const Te=["SelectAndCreate","SelectedTags","Empty","Borderless","Disabled"];export{s as Borderless,p as Disabled,m as Empty,i as SelectAndCreate,r as SelectedTags,Te as __namedExportsOrder,Ee as default};
