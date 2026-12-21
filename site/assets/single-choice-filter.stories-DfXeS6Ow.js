import{j as i,r as m}from"./iframe-D-7bNzFQ.js";import{S as l,F as p}from"./single-choice-filter-BQU6K5NB.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-D0y3Hbw0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-D9742F15.js";import"./createLucideIcon-DlZ9xp8i.js";import"./AccordionPanel-ChlnBkx4.js";import"./useControlled-Ch_Vi2IA.js";import"./useIsoLayoutEffect-B-YYriIZ.js";import"./useRenderElement-DZvVul5M.js";import"./CompositeList-D_IcZqc_.js";import"./useCompositeListItem-DLzv6xEB.js";import"./useBaseUiId-wX45ayG6.js";import"./reason-parts-CEISLJPp.js";import"./useCollapsiblePanel-dSA9azVC.js";import"./useTransitionStatus-DQ4zB358.js";import"./useAnimationFrame-i1sXnJGl.js";import"./useOnMount-CX_fv4g4.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-AFqO6kWS.js";import"./useValueAsRef-C1TJ-IiA.js";import"./useOpenChangeComplete-B-hid6yJ.js";import"./index-Q_wDmxOh.js";import"./index-BTfDaife.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CynFp1VN.js";import"./RadioGroup-C5B2WR3-.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CnC3aJjz.js";import"./CompositeRoot-CCbs02Wr.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DFGte4C7.js";import"./CompositeItem-CfgIA3nW.js";import"./useCompositeItem-Camz-SRa.js";import"./FieldItemContext-DqYRm84p.js";import"./useAriaLabelledBy-Db_2M7rz.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Du7fnKRv.js";import"./radio-group-EWAlYt8j.js";/* empty css                 */import"./check-DbvuT-UL.js";import"./circle-yVCYQHPG.js";import"./RadioIndicator-khi1XF4J.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
