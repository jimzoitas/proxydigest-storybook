import{j as i,r as m}from"./iframe-i7J4H0i-.js";import{S as l,F as p}from"./single-choice-filter-slvyTkAt.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-B3cJBHdt.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Dka2rMZZ.js";import"./createLucideIcon-CTOGTvxC.js";import"./AccordionPanel-DQ5K-jH-.js";import"./useControlled-BOGwylMK.js";import"./useIsoLayoutEffect-BEGvrGLH.js";import"./useRenderElement-C_4Sdob6.js";import"./CompositeList-BNn6kUDB.js";import"./useCompositeListItem-LwntFrxI.js";import"./useBaseUiId-CB4Hn50s.js";import"./reason-parts-BTqOeHbu.js";import"./useCollapsiblePanel-Bvzhc5aN.js";import"./useTransitionStatus-BkwXnxbF.js";import"./useAnimationFrame-DwxE80BR.js";import"./useOnMount-DluwfJR1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Cb6ELCpy.js";import"./useValueAsRef-BSx7kni9.js";import"./useOpenChangeComplete-vcK6Zjnm.js";import"./index-C9JHNWZB.js";import"./index-BqaEnZwZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CcGZA7hR.js";import"./RadioIndicator-ChLKk5h-.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-DxGHXxFN.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-UM67Wly8.js";import"./useLabelableId-D2x9R2DW.js";import"./useValueChanged-CcgPv7Q_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-BOE3_gYa.js";import"./useCompositeItem-35phD0ei.js";import"./FieldItemContext-RlOGnAXp.js";import"./useAriaLabelledBy-Bs-6O3dt.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-CRipW80S.js";/* empty css                 */import"./check-fA2YdcSr.js";import"./circle-Do4-HNX4.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
