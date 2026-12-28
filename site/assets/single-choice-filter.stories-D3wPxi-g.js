import{j as i,r as m}from"./iframe-CWT8Fsp-.js";import{S as l,F as p}from"./single-choice-filter-DA1Z5o9b.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CgJQ5kf7.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BizF1Cs9.js";import"./createLucideIcon-C4HzpD4h.js";import"./AccordionPanel-zHjgDkDU.js";import"./useControlled-BnQv_GHH.js";import"./useIsoLayoutEffect-VsLsfPk5.js";import"./useRenderElement-C-4xE0Tj.js";import"./CompositeList-losIYe83.js";import"./useCompositeListItem-DWGyajHe.js";import"./useBaseUiId-CO02bo3d.js";import"./reason-parts-CWbMNCow.js";import"./useCollapsiblePanel-DtJq1N_T.js";import"./useTransitionStatus-BGHBi9tQ.js";import"./useAnimationFrame-DQkhMjpF.js";import"./useOnMount-4Fe3eXBu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-MgtvuwX8.js";import"./useValueAsRef-DDcj5vKZ.js";import"./useOpenChangeComplete-VHPLWzMe.js";import"./index-DgmKe9t2.js";import"./index-CWXQirQB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-GmnsL-s4.js";import"./RadioGroup-Ai42bYNZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-Dh1Mk4bI.js";import"./CompositeRoot-BgzR7bvV.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-D4Bhp0so.js";import"./CompositeItem-B_S8UQ9L.js";import"./useCompositeItem-DrcLYYMJ.js";import"./FieldItemContext-DZGdXXpJ.js";import"./useAriaLabelledBy-B7NjZk_n.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-VsjMvpcE.js";import"./radio-group-Dckb-cJ1.js";/* empty css                 */import"./check-DdJnLVrJ.js";import"./circle-VWWlhsKV.js";import"./RadioIndicator-5nr5V1OH.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
