import{j as i,r as m}from"./iframe-DWzZ4I_g.js";import{S as l,F as p}from"./single-choice-filter-8u3h6SFt.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DJ4BGroY.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-iCLuHJyK.js";import"./createLucideIcon-p_oPl-K8.js";import"./AccordionPanel-MSHB5XSi.js";import"./useControlled-BXWDzwHI.js";import"./useIsoLayoutEffect-CoQc9rfd.js";import"./useRenderElement-CHssZ2En.js";import"./CompositeList-CjD4kZ-A.js";import"./useCompositeListItem-OexessIL.js";import"./useBaseUiId-RPHXpUwV.js";import"./reason-parts-CXrP1_x9.js";import"./useCollapsiblePanel-DK5B2HZk.js";import"./useTransitionStatus-Br2JpFie.js";import"./useAnimationFrame-C_uysv3Z.js";import"./useOnMount-CSpail8G.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Dr-4oG-R.js";import"./useValueAsRef-DCYdItJS.js";import"./useOpenChangeComplete-Ccz5k5lT.js";import"./index-B8l6i4nw.js";import"./index-BbXN1S5i.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-C6I8kZEB.js";import"./RadioIndicator-Cc_E1DSA.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-B2oxFHGm.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-BWvz-n7d.js";import"./useLabelableId-BucX6hOm.js";import"./useValueChanged-CIb7zEIN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-BUjlLK5B.js";import"./useCompositeItem-BPqS30dP.js";import"./FieldItemContext-COM-wVbl.js";import"./useAriaLabelledBy-Ckk9mnTS.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-fwKMQtrB.js";/* empty css                 */import"./check-D6sWfQZG.js";import"./circle-13SzN_xB.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
