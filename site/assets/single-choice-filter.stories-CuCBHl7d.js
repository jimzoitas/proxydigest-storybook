import{j as i,r as m}from"./iframe-BaHxLDyn.js";import{S as l,F as p}from"./single-choice-filter-DnDCHSP9.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-B16bnDEe.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-D-E33XJL.js";import"./createLucideIcon-D025h-zU.js";import"./AccordionPanel-CvT5isVw.js";import"./useControlled-BLUQjI9N.js";import"./useIsoLayoutEffect-Btq2XAFZ.js";import"./useRenderElement-hxtVL_gF.js";import"./CompositeList-B2jRSNs-.js";import"./useCompositeListItem-DxNLOO7c.js";import"./useBaseUiId-BGsVXsQm.js";import"./reason-parts-B-TgRDaL.js";import"./useCollapsiblePanel-DE4QBYtP.js";import"./useTransitionStatus-CoVTcmVX.js";import"./useAnimationFrame-BKGXsTmX.js";import"./useOnMount-SNFFyrO6.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BwWqXscp.js";import"./useValueAsRef-lMeEonKZ.js";import"./useOpenChangeComplete-DmfzNaV9.js";import"./index-CgrjELQy.js";import"./index-7y2eobVw.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DuY-3va6.js";import"./RadioIndicator-Dq9vgl28.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-Db5XWqp-.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-BDdsvN_Z.js";import"./useSetFieldFocused-xLvVKXvX.js";import"./useValueChanged-028Mc-Gg.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-BpBv7fiP.js";import"./useCompositeItem-_Fq-zblo.js";import"./FieldItemContext-DmU2-ch0.js";import"./useAriaLabelledBy-D_mwlgAD.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-DqOoJhIs.js";/* empty css                 */import"./check-BiSRIR4i.js";import"./circle-tN_Rso99.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
