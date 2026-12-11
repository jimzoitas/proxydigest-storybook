import{j as i,r as m}from"./iframe-D5_-_7b-.js";import{S as l,F as p}from"./single-choice-filter-FEcI8j9p.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BetRwEPV.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CxM88dz6.js";import"./createLucideIcon-DnJSehmv.js";import"./AccordionPanel-CqVgQC4D.js";import"./useControlled-q42S5S1s.js";import"./useIsoLayoutEffect-DW-Qtnzg.js";import"./useRenderElement-DizQH-lk.js";import"./CompositeList-DWi2p4Z3.js";import"./useCompositeListItem-BiyfPf-S.js";import"./useBaseUiId-CAAr7KqR.js";import"./reason-parts-BcpASX9V.js";import"./useCollapsiblePanel-BPYzpmJp.js";import"./useTransitionStatus-Cz3AhB68.js";import"./useAnimationFrame-CAmTLbA9.js";import"./useOnMount-BiORA3HB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CtmQKy2y.js";import"./useValueAsRef-BPmmDdZL.js";import"./useOpenChangeComplete-B-z6Gomc.js";import"./index-j_raf0my.js";import"./index-Cg44na39.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-N2ogYsly.js";import"./RadioIndicator-DoDEJGkZ.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-C-ov5Yqc.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-BYwSUOap.js";import"./useSetFieldFocused-Bq5qke83.js";import"./useValueChanged-Bi4jDh3J.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-DQPnaEAL.js";import"./useCompositeItem-BhQ2s1jz.js";import"./FieldItemContext-DjaUW6TN.js";import"./useAriaLabelledBy-B6DfzjGZ.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-CGrhEJXN.js";/* empty css                 */import"./check-Bfa3kCNZ.js";import"./circle-C9ueup0Q.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const pe=["Owner","RestoredSelection"];export{a as Owner,o as RestoredSelection,pe as __namedExportsOrder,me as default};
