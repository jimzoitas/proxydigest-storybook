import{j as s}from"./iframe-CwKsx64y.js";import{B as n}from"./button-COQVOPG7.js";import{P as t}from"./plus-BgPFfqUa.js";import{P as m}from"./pencil-t8fV9rrE.js";import{T as h}from"./trash-2-CRJUZKxl.js";import{C as B}from"./check-aCS0YYeY.js";import{X as j}from"./x-D-C83bcH.js";import"./preload-helper-PPVm8Dsz.js";import"./indicator-LAswd-W1.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-rkoxqNrk.js";import"./useButton-BmKKevu_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-KSVoQ7Kp.js";import"./useRenderElement-Bstbozfz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Ceada4JI.js";import"./createLucideIcon-s4YglMKd.js";const x=["action","destructive","function","proxy-ai","accent-purple","accent-golden"],p=["primary","secondary","tertiary","ghost","link"],y=["xsmall","small","medium","regular","large"],b=["xxsmall",...y],M={title:"Design System Package/Button",component:n,parameters:{controls:{include:["children","intent","emphasis","size","iconOnly","loading","disabled","shape","iconSize","iconTone","indicator"]}},args:{children:"Save",intent:"action",emphasis:"primary",size:"medium",iconOnly:!1,loading:!1,disabled:!1},argTypes:{children:{control:"text"},intent:{control:"select",options:x},emphasis:{control:"select",options:p},size:{control:"select",options:b},iconOnly:{control:"boolean"},loading:{control:"boolean"},disabled:{control:"boolean"},shape:{control:"select",options:["default","circle"]},iconSize:{control:"select",options:["default","medium","large"]},iconTone:{control:"select",options:["default","action"]},indicator:{control:{type:"select",labels:{false:"None",true:"Dot"}},options:[!1,3,"99+",!0]}}},a={},o={render:()=>s.jsx("div",{className:"pf-button-story-grid",children:x.flatMap(e=>p.map(u=>s.jsx(n,{intent:e,emphasis:u,children:e},`${e}-${u}`)))})},i={render:()=>s.jsxs("div",{className:"pf-button-story-row",children:[y.map(e=>s.jsx(n,{size:e,children:e},e)),b.map(e=>s.jsx(n,{size:e,iconOnly:!0,"aria-label":e,children:s.jsx(t,{})},`icon-${e}`))]})},v=p.filter(e=>e!=="link"),r={render:()=>s.jsx("div",{className:"pf-button-story-stack",children:v.map(e=>s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx(n,{emphasis:e,children:"Rest"}),s.jsx(n,{emphasis:e,"data-preview-state":"hover",children:"Hover"}),s.jsx(n,{emphasis:e,"data-preview-state":"pressed",children:"Pressed"}),s.jsx(n,{emphasis:e,disabled:!0,children:"Disabled"}),s.jsx(n,{emphasis:e,loading:!0,children:"Loading"})]},e))})},l={render:()=>s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx(n,{emphasis:"ghost",iconOnly:!0,shape:"circle","aria-label":"Circle",children:s.jsx(t,{})}),s.jsx(n,{emphasis:"ghost",iconOnly:!0,iconSize:"medium","aria-label":"20px",children:s.jsx(t,{})}),s.jsx(n,{emphasis:"ghost",iconOnly:!0,iconSize:"large","aria-label":"24px",children:s.jsx(t,{})}),s.jsx(n,{emphasis:"ghost",iconOnly:!0,iconTone:"action","aria-label":"Action",children:s.jsx(t,{})}),s.jsx(n,{emphasis:"tertiary",size:"small",iconOnly:!0,indicator:3,"aria-label":"Filters, 3 applied",children:s.jsx(t,{})}),s.jsx(n,{emphasis:"tertiary",indicator:!0,"aria-label":"Filters, new",children:"Filters"})]})},c={render:()=>s.jsx("div",{className:"pf-button-story-row",children:["link","tertiary"].map(e=>s.jsxs("span",{className:"pf-button-story-row",children:[s.jsx(n,{emphasis:e,render:s.jsx("a",{href:"#docs"}),nativeButton:!1,children:"Docs"}),s.jsx(n,{emphasis:e,render:s.jsx("a",{href:"#docs"}),nativeButton:!1,disabled:!0,children:"Docs disabled"})]},e))})},d={render:()=>s.jsxs("div",{className:"pf-button-story-stack",children:[s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx("span",{children:"AddButton soft"}),s.jsxs(n,{emphasis:"secondary",size:"small",children:[s.jsx(t,{})," Add"]})]}),s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx("span",{children:"AddButton block md / sm"}),s.jsxs(n,{size:"medium",children:[s.jsx(t,{})," Add"]}),s.jsxs(n,{size:"small",children:[s.jsx(t,{})," Add"]})]}),s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx("span",{children:"IconButton ghost"}),s.jsx(n,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton ghost",children:s.jsx(m,{})})]}),s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx("span",{children:"IconButton soft"}),s.jsx(n,{emphasis:"secondary",size:"small",iconOnly:!0,"aria-label":"IconButton soft",children:s.jsx(m,{})})]}),s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx("span",{children:"IconButton danger"}),s.jsx(n,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton danger",children:s.jsx(h,{})})]}),s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx("span",{children:"RowActions"}),s.jsx(n,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions edit",children:s.jsx(m,{})}),s.jsx(n,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions delete",children:s.jsx(h,{})})]}),s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx("span",{children:"CommitActions save / cancel"}),s.jsx(n,{size:"xsmall",iconOnly:!0,"aria-label":"CommitActions save",children:s.jsx(B,{})}),s.jsx(n,{intent:"destructive",emphasis:"secondary",size:"xsmall",iconOnly:!0,"aria-label":"CommitActions cancel",children:s.jsx(j,{})})]})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-grid">
      {intents.flatMap(intent => emphases.map(emphasis => <Button key={\`\${intent}-\${emphasis}\`} intent={intent} emphasis={emphasis}>
            {intent}
          </Button>))}
    </div>
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      {textSizes.map(size => <Button key={size} size={size}>
          {size}
        </Button>)}
      {sizes.map(size => <Button key={\`icon-\${size}\`} size={size} iconOnly aria-label={size}>
          <Plus />
        </Button>)}
    </div>
}`,...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-stack">
      {stateEmphases.map(emphasis => <div className="pf-button-story-row" key={emphasis}>
          <Button emphasis={emphasis}>Rest</Button>
          <Button emphasis={emphasis} data-preview-state="hover">
            Hover
          </Button>
          <Button emphasis={emphasis} data-preview-state="pressed">
            Pressed
          </Button>
          <Button emphasis={emphasis} disabled>
            Disabled
          </Button>
          <Button emphasis={emphasis} loading>
            Loading
          </Button>
        </div>)}
    </div>
}`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      <Button emphasis="ghost" iconOnly shape="circle" aria-label="Circle">
        <Plus />
      </Button>
      <Button emphasis="ghost" iconOnly iconSize="medium" aria-label="20px">
        <Plus />
      </Button>
      <Button emphasis="ghost" iconOnly iconSize="large" aria-label="24px">
        <Plus />
      </Button>
      <Button emphasis="ghost" iconOnly iconTone="action" aria-label="Action">
        <Plus />
      </Button>
      <Button emphasis="tertiary" size="small" iconOnly indicator={3} aria-label="Filters, 3 applied">
        <Plus />
      </Button>
      <Button emphasis="tertiary" indicator aria-label="Filters, new">
        Filters
      </Button>
    </div>
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      {(["link", "tertiary"] as const).map(emphasis => <span className="pf-button-story-row" key={emphasis}>
          <Button emphasis={emphasis} render={<a href="#docs" />} nativeButton={false}>
            Docs
          </Button>
          <Button emphasis={emphasis} render={<a href="#docs" />} nativeButton={false} disabled>
            Docs disabled
          </Button>
        </span>)}
    </div>
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-stack">
      <div className="pf-button-story-row">
        <span>AddButton soft</span>
        <Button emphasis="secondary" size="small">
          <Plus /> Add
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>AddButton block md / sm</span>
        <Button size="medium">
          <Plus /> Add
        </Button>
        <Button size="small">
          <Plus /> Add
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>IconButton ghost</span>
        <Button emphasis="ghost" size="small" iconOnly aria-label="IconButton ghost">
          <Pencil />
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>IconButton soft</span>
        <Button emphasis="secondary" size="small" iconOnly aria-label="IconButton soft">
          <Pencil />
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>IconButton danger</span>
        <Button intent="destructive" emphasis="ghost" size="small" iconOnly aria-label="IconButton danger">
          <Trash2 />
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>RowActions</span>
        <Button emphasis="ghost" size="small" iconOnly aria-label="RowActions edit">
          <Pencil />
        </Button>
        <Button intent="destructive" emphasis="ghost" size="small" iconOnly aria-label="RowActions delete">
          <Trash2 />
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>CommitActions save / cancel</span>
        <Button size="xsmall" iconOnly aria-label="CommitActions save">
          <Check />
        </Button>
        <Button intent="destructive" emphasis="secondary" size="xsmall" iconOnly aria-label="CommitActions cancel">
          <X />
        </Button>
      </div>
    </div>
}`,...d.parameters?.docs?.source}}};const H=["Playground","Matrix","Sizes","States","IconOptions","Links","V1Replacements"];export{l as IconOptions,c as Links,o as Matrix,a as Playground,i as Sizes,r as States,d as V1Replacements,H as __namedExportsOrder,M as default};
