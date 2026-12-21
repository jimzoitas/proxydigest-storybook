import{j as i,r as m}from"./iframe-b08CL0Tt.js";import{S as l,F as p}from"./single-choice-filter-D8lKtlNh.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BMk9kFwd.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DFyGhwSC.js";import"./createLucideIcon-CRXxcETd.js";import"./AccordionPanel-CDj_YgJy.js";import"./useControlled-CVlpjTCr.js";import"./useIsoLayoutEffect-DnspmUN2.js";import"./useRenderElement-CubbNJPl.js";import"./CompositeList-BNJvgFLh.js";import"./useCompositeListItem-BgnIjL6f.js";import"./useBaseUiId-DFMyleJt.js";import"./reason-parts-CNIlUmXg.js";import"./useCollapsiblePanel-ShKaZoMc.js";import"./useTransitionStatus-GWom9fdl.js";import"./useAnimationFrame-DkFTi-vM.js";import"./useOnMount-CK6-hL3C.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DyLDEu1r.js";import"./useValueAsRef-BmSOVqeu.js";import"./useOpenChangeComplete-BUgiBNZC.js";import"./index-xFlEEnvo.js";import"./index-DDkUOEBV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-ZH7B4UaM.js";import"./RadioGroup-CvRYUdDN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-sSYuMR_5.js";import"./CompositeRoot-D4Gt8ook.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-CJ-T_buv.js";import"./CompositeItem-D0hw1n5A.js";import"./useCompositeItem-oVxNonXf.js";import"./FieldItemContext-DbBxC406.js";import"./useAriaLabelledBy-mYrmXoe1.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-vvbgxW4N.js";import"./radio-group-B4nwr3zz.js";/* empty css                 */import"./check-CVe0sG8-.js";import"./circle-Bxn8BYMW.js";import"./RadioIndicator-pTDPwDwa.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
