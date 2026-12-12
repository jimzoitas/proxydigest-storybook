import{j as i,r as m}from"./iframe-C0FoCR23.js";import{S as l,F as p}from"./single-choice-filter-PmT-KVzO.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CXUB0ZHb.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-C7kpSwJp.js";import"./createLucideIcon-BP6UKf71.js";import"./AccordionPanel-CMFvukYH.js";import"./useControlled-DIziqihj.js";import"./useIsoLayoutEffect-9Cz8U2Jd.js";import"./useRenderElement-LdMBvxG8.js";import"./CompositeList-BbPzFpdR.js";import"./useCompositeListItem-COcl45DI.js";import"./useBaseUiId-rxctyMXS.js";import"./reason-parts-i4KFnwWP.js";import"./useCollapsiblePanel-BVX9VHcb.js";import"./useTransitionStatus-ChjcFEAw.js";import"./useAnimationFrame-DckN7Ta8.js";import"./useOnMount-CjDUf5-J.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-f5oL63Jw.js";import"./useValueAsRef-BZPVKsRP.js";import"./useOpenChangeComplete-tTqqSdGP.js";import"./index-tTU760mz.js";import"./index-BPI728ZT.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-B8ldOkwA.js";import"./RadioGroup-CwkLNEG6.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DPP5jq6G.js";import"./CompositeRoot-BLA1bs2F.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-ZGFRAgLY.js";import"./CompositeItem-DA13TRKx.js";import"./useCompositeItem-ugilFICC.js";import"./FieldItemContext-DGcfy2SY.js";import"./useAriaLabelledBy-sjDdIlTw.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DCuN7M9F.js";import"./radio-group-DIa36pOr.js";/* empty css                 */import"./check-C6awMkdt.js";import"./circle-Bipz2gdE.js";import"./RadioIndicator-BbhVNtP5.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
