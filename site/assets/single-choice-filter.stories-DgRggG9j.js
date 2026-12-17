import{j as i,r as m}from"./iframe-DmT36txJ.js";import{S as l,F as p}from"./single-choice-filter-DkkFu6TC.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Dm1VLjRb.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BsG-CQJ5.js";import"./createLucideIcon-DA1k4Mg_.js";import"./AccordionPanel-B6os2SK3.js";import"./useControlled-DPIVdf48.js";import"./useIsoLayoutEffect-DcF_A7ta.js";import"./useRenderElement-BGiW4-44.js";import"./CompositeList-C56VBb3E.js";import"./useCompositeListItem-DHfh1JjY.js";import"./useBaseUiId-324eSIC4.js";import"./reason-parts-CGY_89vY.js";import"./useCollapsiblePanel-DCgCgSCN.js";import"./useTransitionStatus-Iuyue52Q.js";import"./useAnimationFrame-DOulkLTq.js";import"./useOnMount-DBiDATVR.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CXWTuvPf.js";import"./useValueAsRef-Bok1gy6o.js";import"./useOpenChangeComplete-BvGKX_5K.js";import"./index-huqZoExd.js";import"./index-BIJPiZvI.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-OYxZZYKg.js";import"./RadioGroup-7Ohm179K.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DrlMH-Qp.js";import"./CompositeRoot-BD_W6j6c.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-afgOTGW3.js";import"./CompositeItem-DyUNucm2.js";import"./useCompositeItem-DhhYPTYa.js";import"./FieldItemContext-Cdh4SKZ4.js";import"./useAriaLabelledBy-BkACQto8.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BN4fhzSF.js";import"./radio-group-B03_nqF6.js";/* empty css                 */import"./check-D2JdcczT.js";import"./circle-galo6y6R.js";import"./RadioIndicator-C3qbxd2B.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
