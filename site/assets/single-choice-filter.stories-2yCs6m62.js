import{j as i,r as m}from"./iframe-C9cf-w0u.js";import{S as l,F as p}from"./single-choice-filter-BQKQ23Qc.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BGJnJRCF.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CRZBky9B.js";import"./createLucideIcon-DY0u1_Rk.js";import"./AccordionPanel-DdqorZ7n.js";import"./useControlled-BlFvySRr.js";import"./useIsoLayoutEffect-DneDV1WB.js";import"./useRenderElement-Zvaqxior.js";import"./CompositeList-DtblwYfT.js";import"./useCompositeListItem-CC3Pikzh.js";import"./useBaseUiId-CIt-yzM5.js";import"./reason-parts-B9khEa39.js";import"./useCollapsiblePanel-DwNLw_In.js";import"./useTransitionStatus-DqqbQNdN.js";import"./useAnimationFrame-CfKrdLZm.js";import"./useOnMount-Doidugi8.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-p4W3nE0m.js";import"./useValueAsRef-BvJk970x.js";import"./useOpenChangeComplete-Dot0EBjZ.js";import"./index-DCWpSku4.js";import"./index-y1qCSHn0.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-PoXV5sUx.js";import"./RadioGroup-CGpWX6wH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-ETXjDONa.js";import"./CompositeRoot-DLrUnMSY.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-C322lPPs.js";import"./CompositeItem-PghacWNb.js";import"./useCompositeItem-BZzCH96W.js";import"./FieldItemContext-By3qLcbD.js";import"./useAriaLabelledBy-BhTLKVgl.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CNNkQZ8d.js";import"./radio-group-CfiGF2Zt.js";/* empty css                 */import"./check-ILXQMYyy.js";import"./circle-Hd9Z3S_X.js";import"./RadioIndicator-CtObLtxT.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "shared"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Shared with me"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear Owner filter"
    }));
    await expect(canvas.getByRole("radio", {
      name: "All"
    })).toBeChecked();
    await expect(canvas.getByRole("button", {
      name: "Owner"
    })).toHaveFocus();
  }
}`,...a.parameters?.docs?.source}}};const ce=["Owner","RestoredSelection"];export{o as Owner,a as RestoredSelection,ce as __namedExportsOrder,pe as default};
