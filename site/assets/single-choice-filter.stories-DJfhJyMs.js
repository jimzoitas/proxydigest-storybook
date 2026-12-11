import{j as i,r as m}from"./iframe-XsTk5F-n.js";import{S as l,F as p}from"./single-choice-filter-fb3vGgI2.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Mydhuqrz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DSolAewo.js";import"./createLucideIcon-D1NMEdAH.js";import"./AccordionPanel-BCU-IUdN.js";import"./useControlled-ClImJ8rj.js";import"./useIsoLayoutEffect-CirTU0n9.js";import"./useRenderElement-BGum_07c.js";import"./CompositeList-BHakvaIb.js";import"./useCompositeListItem-CGGrqL6W.js";import"./useBaseUiId-SxLnJoyx.js";import"./reason-parts-B4Df-Ks3.js";import"./useCollapsiblePanel-BHQHg5Jw.js";import"./useTransitionStatus-nXfd3m1d.js";import"./useAnimationFrame-Dxhq4hUK.js";import"./useOnMount-CrP3Y-1O.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BZgI-gHG.js";import"./useValueAsRef-C7nh55wq.js";import"./useOpenChangeComplete-QeLdDpzL.js";import"./index-3_0ffx3W.js";import"./index-CEK8MzIC.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BcCgx7BY.js";import"./RadioIndicator-C7vkqrb9.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-CNu04TJF.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-BFLsdKG4.js";import"./useSetFieldFocused-CygB43m-.js";import"./useValueChanged-BcGDfJJN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-DqdC7_p-.js";import"./useCompositeItem-DMnEiVIV.js";import"./FieldItemContext-Cw8KjY5c.js";import"./useAriaLabelledBy-DMN7aRjZ.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-CMvKKZQE.js";/* empty css                 */import"./check-944agExq.js";import"./circle-B6WrYkpc.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
