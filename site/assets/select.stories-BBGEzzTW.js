import{j as e,r as y}from"./iframe-jv1RVk8K.js";import{S as x,a as b,b as j,c as P,e as O,f as I,d as s,g as T,h as W}from"./select-SpEt50KR.js";import{i as F}from"./input-sizes-Ca1GUdUz.js";import{P as B,a as D,b as E}from"./popover-C9_e6763.js";import{I as N}from"./icon-1M9FgNp-.js";import{C as R}from"./chevron-down-DEK6m2aj.js";import{B as U}from"./button-YGXBOtpO.js";import{S as $}from"./sparkles-DlE8r566.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./floating-BNEmHnI0.js";import"./check-Coq1AgQ1.js";import"./createLucideIcon-SHkVSDFP.js";import"./SelectSeparator-DLjNSNpq.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useRenderElement-DVMNZezY.js";import"./ListboxSeparator-CODxHjeZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./reason-parts-gfPtZQHB.js";import"./useIsoLayoutEffect-Cazu_NCG.js";import"./FloatingRootStore-C5CzSI4B.js";import"./useOpenChangeComplete-CFXWJB2c.js";import"./index-DG1BBOdK.js";import"./index-Cnpv8x0v.js";import"./useAnimationFrame-B5nNrgfE.js";import"./useOnMount-DjQ6ytR7.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-ByQkorxl.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-KgqoZp0S.js";import"./with-selector-C76Ia1_3.js";import"./useTimeout-Bymt7yvz.js";import"./useTransitionStatus-D1cWgm0N.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C8426euX.js";import"./useValueAsRef-CviKAiOV.js";import"./useSetFieldFocused-Dcdg1QqN.js";import"./useBaseUiId-CqqwLf6j.js";import"./formatErrorMessage-ChoxhDD1.js";import"./getPseudoElementBounds-4svv4H6M.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B7EjYNKX.js";import"./useOpenInteractionType-BZEHztFK.js";import"./useTypeahead-C04gqIzQ.js";import"./useButton-BTNRpA-9.js";import"./inertValue-Bs6y77Op.js";import"./CompositeList-RZDLmW8H.js";import"./useCompositeListItem-BEaXB2um.js";import"./usePositioner-CeAlwALz.js";import"./DirectionContext-CJ8f5_-p.js";import"./useAnchoredPopupScrollLock-CV6Wp38e.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-g9EfOMnT.js";import"./composite-DrRmP47D.js";import"./CSPContext-B010pBbu.js";import"./PopoverPopup-CXf3ab4z.js";import"./store-BLT_I0fS.js";import"./useTriggerFocusGuards-BtxW71lH.js";import"./safePolygon-DJ2vt9Sh.js";import"./usePopupHandleStore-lVGm9yZ5.js";import"./useTriggerSwitchTransition-Cj2VUIbn.js";import"./indicator-D7khsgRy.js";import"./Button-DsHkbG0m.js";import"./loader-circle-TNogmc9r.js";const G=[{value:"apple",label:"Apple",description:"Crisp and sweet"},{value:"banana",label:"Banana",description:"Soft, high in potassium"},{value:"cherry",label:"Cherry",description:"Small stone fruit"},{value:"grape",label:"Grape",description:"Grows in bunches"},{value:"pear",label:"Pear",description:"Juicy, grainy flesh"}],q=[{value:"long",label:"Organic cold-pressed extra virgin olive oil from a single estate, harvested early in the season"},...Array.from({length:39},(r,a)=>({value:`ingredient-${a+1}`,label:`Ingredient ${a+1}`}))];function w({size:r,inset:a,itemSize:n,label:o="Ingredient",appearance:l,disabled:t,invalid:z,placeholder:A,defaultOpen:L,options:C,withDescriptions:V=!1}){const k=l==="ai-workspace";return e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(x,{items:C,disabled:t,defaultOpen:L,defaultValue:null,children:[e.jsx(b,{"aria-label":o,size:r,inset:a,appearance:l,leadingIcon:k?e.jsx($,{}):void 0,showIndicator:!k,"aria-invalid":z||void 0,children:e.jsx(j,{placeholder:A})}),e.jsx(P,{children:C.map(i=>e.jsx(s,{size:n,value:i.value,description:V?i.description:void 0,children:i.label},i.value))})]})})})}const nr={title:"Design System Package/Select",parameters:{layout:"fullscreen"},args:{size:"medium",inset:"default",itemSize:"default",appearance:"default",disabled:!1,invalid:!1,placeholder:"Pick a fruit",defaultOpen:!1,options:G},argTypes:{size:{control:"inline-radio",options:F},appearance:{control:"inline-radio",options:["default","ai","ai-workspace"]},inset:{control:"inline-radio",options:["default","compact"],if:{arg:"appearance",eq:"default"}},itemSize:{control:"inline-radio",options:["default","xsmall"]},disabled:{control:"boolean"},invalid:{control:"boolean"},placeholder:{control:"text"},defaultOpen:{table:{disable:!0}},options:{table:{disable:!0}}},render:r=>e.jsx(w,{...r})},p={},c={args:{size:"small",inset:"compact",itemSize:"xsmall",label:"Unit",placeholder:"Pick a unit",options:[{value:"g",label:"g"},{value:"kg",label:"kg"}]}},m={args:{defaultOpen:!0}},d={args:{appearance:"ai",size:"small",placeholder:"Agent"}},u={args:{appearance:"ai-workspace",size:"small",placeholder:"Agent"}},g={args:{defaultOpen:!0},render:r=>e.jsx(w,{...r,withDescriptions:!0})},h={args:{defaultOpen:!0,options:q,placeholder:"Pick one"}},S={render:({size:r})=>e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(x,{defaultOpen:!0,defaultValue:"apple",items:G,children:[e.jsx(b,{"aria-label":"Ingredient",size:r,children:e.jsx(j,{})}),e.jsxs(P,{children:[e.jsxs(O,{children:[e.jsx(I,{children:"Fruit"}),e.jsx(s,{value:"apple",children:"Apple"}),e.jsx(s,{value:"pear",children:"Pear"})]}),e.jsx(T,{}),e.jsxs(O,{children:[e.jsx(I,{children:"Berries"}),e.jsx(s,{value:"cherry",children:"Cherry"}),e.jsx(s,{value:"grape",disabled:!0,children:"Grape"})]})]})]})})})},f={render:function(){const[a,n]=y.useState(!1),[o,l]=y.useState("Viewer");return e.jsxs(B,{open:a,onOpenChange:n,children:[e.jsxs(D,{render:e.jsx(W,{"aria-label":`Role: ${o}`}),children:[e.jsx("span",{children:o}),e.jsx(N,{size:"small",tone:"muted",children:e.jsx(R,{})})]}),e.jsx(E,{"aria-label":"Choose a role",layout:"picker",align:"start",children:["Viewer","Editor"].map(t=>e.jsx(U,{emphasis:"ghost",fullWidth:!0,align:"start","aria-pressed":t===o,onClick:()=>{l(t),n(!1)},children:t},t))})]})}},v={parameters:{docs:{description:{story:"Compact caps the popup at the input group’s compact measure and respects the available space above or below the trigger."}}},render:()=>e.jsxs(x,{defaultOpen:!0,children:[e.jsx(b,{"aria-label":"Physical state",children:e.jsx(j,{placeholder:"Choose a state"})}),e.jsx(P,{maxHeight:"compact",children:["Liquid","Paste","Powder","Granules","Flakes","Gel","Foam","Solid","Other"].map(r=>e.jsx(s,{value:r,children:r},r))})]})};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    size: "small",
    inset: "compact",
    itemSize: "xsmall",
    label: "Unit",
    placeholder: "Pick a unit",
    options: [{
      value: "g",
      label: "g"
    }, {
      value: "kg",
      label: "kg"
    }]
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai",
    size: "small",
    placeholder: "Agent"
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai-workspace",
    size: "small",
    placeholder: "Agent"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  },
  render: args => <ExampleSelect {...args} withDescriptions />
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    options: longList,
    placeholder: "Pick one"
  }
}`,...h.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: ({
    size
  }) => <div className="pf-select-story-frame">
      <div className="pf-select-story-field">
        <Select defaultOpen defaultValue="apple" items={fruits}>
          <SelectTrigger aria-label="Ingredient" size={size}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectGroupLabel>Fruit</SelectGroupLabel>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="pear">Pear</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectGroupLabel>Berries</SelectGroupLabel>
              <SelectItem value="cherry">Cherry</SelectItem>
              <SelectItem value="grape" disabled>
                Grape
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
}`,...S.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function RolePicker() {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState("Viewer");
    return <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<SelectionFieldTrigger aria-label={\`Role: \${value}\`} />}>
          <span>{value}</span>
          <Icon size="small" tone="muted">
            <ChevronDown />
          </Icon>
        </PopoverTrigger>
        <PopoverContent aria-label="Choose a role" layout="picker" align="start">
          {["Viewer", "Editor"].map(role => <Button key={role} emphasis="ghost" fullWidth align="start" aria-pressed={role === value} onClick={() => {
          setValue(role);
          setOpen(false);
        }}>
              {role}
            </Button>)}
        </PopoverContent>
      </Popover>;
  }
}`,...f.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Compact caps the popup at the input group’s compact measure and respects the available space above or below the trigger."
      }
    }
  },
  render: () => <Select defaultOpen>
      <SelectTrigger aria-label="Physical state">
        <SelectValue placeholder="Choose a state" />
      </SelectTrigger>
      <SelectContent maxHeight="compact">
        {["Liquid", "Paste", "Powder", "Granules", "Flakes", "Gel", "Foam", "Solid", "Other"].map(state => <SelectItem key={state} value={state}>
            {state}
          </SelectItem>)}
      </SelectContent>
    </Select>
}`,...v.parameters?.docs?.source}}};const lr=["Playground","CompactUnits","Open","AiAppearance","AiWorkspaceAppearance","WithDescription","LongList","WithGroups","CustomPicker","CompactPopup"];export{d as AiAppearance,u as AiWorkspaceAppearance,v as CompactPopup,c as CompactUnits,f as CustomPicker,h as LongList,m as Open,p as Playground,g as WithDescription,S as WithGroups,lr as __namedExportsOrder,nr as default};
