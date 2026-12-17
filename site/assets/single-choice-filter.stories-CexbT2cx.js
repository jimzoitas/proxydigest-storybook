import{j as i,r as m}from"./iframe-BjvWPnyK.js";import{S as l,F as p}from"./single-choice-filter-BaeIrO3K.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-D4Jgn319.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CCuzZkPw.js";import"./createLucideIcon-Cst-62XH.js";import"./AccordionPanel-Db8s1i9l.js";import"./useControlled-YVlhgD7R.js";import"./useIsoLayoutEffect-Jypue9m7.js";import"./useRenderElement-CUxYBNVD.js";import"./CompositeList-Q3GRf3MI.js";import"./useCompositeListItem-RR3sZueb.js";import"./useBaseUiId-BxgKKo5T.js";import"./reason-parts-DmR8x-tc.js";import"./useCollapsiblePanel-CRDuVSM-.js";import"./useTransitionStatus-C9Ma2ERp.js";import"./useAnimationFrame-KE0rP50r.js";import"./useOnMount-QWsl7amc.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CG8Utu8N.js";import"./useValueAsRef-Bpk55vz3.js";import"./useOpenChangeComplete-B0mV3NUQ.js";import"./index-BR426Zdn.js";import"./index-BNIh_lgU.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-D4TaSAup.js";import"./RadioGroup-yX4yrMDT.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CHdleSgQ.js";import"./CompositeRoot-CZIUNLQ1.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-CiXpF0HC.js";import"./CompositeItem-CdMSSL5-.js";import"./useCompositeItem-B123uHAJ.js";import"./FieldItemContext-DpqCtkDG.js";import"./useAriaLabelledBy-Bgdvx8Og.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CCLhPkH7.js";import"./radio-group-W-oheMsw.js";/* empty css                 */import"./check-NXqIVrE-.js";import"./circle-rNNbTxvE.js";import"./RadioIndicator-CKBz_93R.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
