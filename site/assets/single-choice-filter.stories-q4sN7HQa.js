import{j as i,r as m}from"./iframe-CW8N-ZDm.js";import{S as l,F as p}from"./single-choice-filter-D0yDdlhw.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BcL1mXAA.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BMdPNhNC.js";import"./createLucideIcon-DDD8KkRr.js";import"./AccordionPanel-fTgzTuzZ.js";import"./useControlled-DEu62Bkw.js";import"./useIsoLayoutEffect-CR0RURkk.js";import"./useRenderElement-BJKRzlYf.js";import"./CompositeList-BLuupnBu.js";import"./useCompositeListItem-Td_M91aD.js";import"./useBaseUiId-wGG5l8Ls.js";import"./reason-parts-Cg-S9_s3.js";import"./useCollapsiblePanel-80t4BxzA.js";import"./useTransitionStatus-BXIBLmGE.js";import"./useAnimationFrame-Dky7cEq1.js";import"./useOnMount-C6NUBQeL.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DXq4-qQ9.js";import"./useValueAsRef-DaIpz7dg.js";import"./useOpenChangeComplete-Pw57b6t0.js";import"./index-CXoLH3X3.js";import"./index-D7x_xPnY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-D5jCTVYw.js";import"./RadioGroup-CtyX7_vU.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BvsJ1p_s.js";import"./CompositeRoot-BTpvxOfk.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-D35RZei5.js";import"./CompositeItem-CBS3QFxO.js";import"./useCompositeItem-nZMkIYU-.js";import"./FieldItemContext-CgpaIS1Q.js";import"./useAriaLabelledBy-BiwETa2S.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B3VxAVkT.js";import"./radio-group-CKEQyX4t.js";/* empty css                 */import"./check-Dhs-2EiB.js";import"./circle-BWzUV2h5.js";import"./RadioIndicator-BtdahkXh.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
