import{j as i,r as m}from"./iframe-BqyRI7XT.js";import{S as l,F as p}from"./single-choice-filter-BWg3M29Y.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DiLTTikX.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CExmkL31.js";import"./createLucideIcon-BV7tV6Oc.js";import"./AccordionPanel-BeHUXgyN.js";import"./useControlled-BngKrvud.js";import"./useIsoLayoutEffect-CNWMITqV.js";import"./useRenderElement-DmpkSUlN.js";import"./CompositeList-ICCldXuP.js";import"./useCompositeListItem-BtjU02ls.js";import"./useBaseUiId-B89Jw3Eh.js";import"./reason-parts-Bm5TGHuY.js";import"./useCollapsiblePanel-BXLKmg7w.js";import"./useTransitionStatus-DeEut9uK.js";import"./useAnimationFrame-CBxNBtgK.js";import"./useOnMount-jiYv8M3Q.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-B9skhjeI.js";import"./useValueAsRef-B8YGbS_J.js";import"./useOpenChangeComplete-5_5zF4ns.js";import"./index-l0XG_wcT.js";import"./index-hfHH_zDb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-4qVxQ8QD.js";import"./RadioGroup-DtTTZ3mD.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-qnHLW77R.js";import"./CompositeRoot-Bf8XIa9x.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-DJ2NxFUL.js";import"./CompositeItem-Be6JwmF0.js";import"./useCompositeItem-CRZpB-gE.js";import"./FieldItemContext-9mGlI0aA.js";import"./useAriaLabelledBy-C2wc7cAW.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BiCkL-d4.js";import"./radio-group-UDBTqoZP.js";/* empty css                 */import"./check-IZXV84B4.js";import"./circle-BguytCB9.js";import"./RadioIndicator-D3Lk7xVz.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
