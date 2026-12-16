import{j as o,r as d}from"./iframe-D4FN-dFz.js";import{T as u}from"./index-Je3DYc7l.js";import{L as g}from"./label-l5DJ91g0.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CrQQCAZz.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CZzo5pCa.js";import"./x-CRHox8-5.js";import"./createLucideIcon-fEdrQZyt.js";import"./useRender-R1qBodfu.js";import"./useRenderElement-JJiiO2Gq.js";import"./search-l8LPJDH6.js";import"./input-B4kn0WbE.js";import"./Input-D7Wj2Axw.js";import"./useIsoLayoutEffect-CYmnBHZB.js";import"./useTimeout-pySOVBKV.js";import"./useOnMount-CFN17OAg.js";import"./useSetFieldFocused-NYPfN9gT.js";import"./useBaseUiId-gNOCGpCa.js";import"./reason-parts-BFgLoe3v.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CIFlIzDu.js";import"./floating-BNEmHnI0.js";import"./check-BmdyeBoV.js";import"./chevron-down-BCL4SIhS.js";import"./useControlled-BExpQlMf.js";import"./ListboxSeparator-nUNlKBWJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-lbwKER38.js";import"./useOpenChangeComplete-CKQO99Gy.js";import"./index-8QkxZiPn.js";import"./index-BcOO-J27.js";import"./useAnimationFrame-BRrNyAFQ.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-C-9yXa-g.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C_sGlBK3.js";import"./with-selector-BeeEGVu8.js";import"./useTransitionStatus-Byvs-D6x.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BdtEkinx.js";import"./getHighlightReason-WDu01k9p.js";import"./getPseudoElementBounds-CdORLUCZ.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DQgjkLBp.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-DSggwbmX.js";import"./DirectionContext-Cq8s09aO.js";import"./useTypeahead-BaMVwzfd.js";import"./CompositeList-CngpLMJj.js";import"./useCompositeListItem-DHwoEFeT.js";import"./useButton-C4T2Vj-P.js";import"./inertValue-CQxrzhjj.js";import"./usePositioner-iIdHE0GC.js";import"./useAnchoredPopupScrollLock-koo9sJH8.js";import"./useInitialLiveRegionTextMutation-DGjVrgE_.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
